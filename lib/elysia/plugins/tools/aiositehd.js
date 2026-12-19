import { downloadMediaMessage } from '@whiskeysockets/baileys'
import { execFile } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

const MAX_IMAGE_DIM = 4096
const MAX_VIDEO_DIM = 1920

const SHARP_MAP = {
    low: '5:5:0.5:5:5:0.0',
    medium: '5:5:1.0:5:5:0.0',
    high: '5:5:1.8:5:5:0.3'
}

const pluginConfig = {
    name: 'aiositehd',
    alias: ['aushd', 'hdaiosite'],
    category: 'tools',
    description: 'Meningkatkan resolusi dan ketajaman foto atau video menjadi HD (AIOSITE)',
    usage: '.aiositehd [2x|4x] [low|medium|high]',
    example: '.aiositehd 2x high',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 1,
    isEnabled: true
}

function getRawText(m) {
    return (
        m.body ||
        m.text ||
        m.message?.conversation ||
        m.message?.extendedTextMessage?.text ||
        m.message?.imageMessage?.caption ||
        m.message?.videoMessage?.caption ||
        ''
    )
}

function parseOptions(rawText = '') {
    const args = String(rawText).trim().split(/\s+/).filter(Boolean)
    let scale = 2
    let sharpness = 'medium'

    for (const token of args) {
        const clean = token.toLowerCase()
        if (clean === '4x' || clean === '4') scale = 4
        else if (clean === '2x' || clean === '2') scale = 2
        else if (['low', 'rendah'].includes(clean)) sharpness = 'low'
        else if (['medium', 'med', 'sedang'].includes(clean)) sharpness = 'medium'
        else if (['high', 'tajam', 'tinggi'].includes(clean)) sharpness = 'high'
    }

    return { scale, sharpness }
}

function resolveMediaSource(m, rawText = '') {
    const quoted = m.message?.extendedTextMessage?.contextInfo?.quotedMessage
    const stanzaId = m.message?.extendedTextMessage?.contextInfo?.stanzaId
    const participant = m.message?.extendedTextMessage?.contextInfo?.participant

    const candidates = [
        { msg: m.message, isQuoted: false },
        { msg: quoted, isQuoted: true }
    ]

    for (const item of candidates) {
        if (!item.msg) continue
        if (item.msg.imageMessage) {
            return {
                kind: 'image',
                targetMessage: item.isQuoted
                    ? {
                        key: {
                            remoteJid: m.key.remoteJid,
                            id: stanzaId || m.key.id,
                            participant: participant || m.key.participant
                        },
                        message: item.msg
                    }
                    : m
            }
        }
        if (item.msg.videoMessage) {
            return {
                kind: 'video',
                targetMessage: item.isQuoted
                    ? {
                        key: {
                            remoteJid: m.key.remoteJid,
                            id: stanzaId || m.key.id,
                            participant: participant || m.key.participant
                        },
                        message: item.msg
                    }
                    : m
            }
        }
    }

    const urlMatch = String(rawText).match(/https?:\/\/[^\s]+/i)
    if (urlMatch) {
        return { kind: 'url', url: urlMatch[0] }
    }

    return null
}

async function probeDimensions(ffmpegBin, inputPath) {
    try {
        const { stderr } = await execFileAsync(ffmpegBin, ['-hide_banner', '-i', inputPath])
        const match = stderr.match(/Video:\s*[^,]+,\s*[^,]+,\s*(\d{2,5})x(\d{2,5})/)
        if (!match) return { width: null, height: null }
        return { width: Number(match[1]), height: Number(match[2]) }
    } catch (error) {
        const stderr = String(error?.stderr || '')
        const match = stderr.match(/Video:\s*[^,]+,\s*[^,]+,\s*(\d{2,5})x(\d{2,5})/)
        if (match) return { width: Number(match[1]), height: Number(match[2]) }
        return { width: null, height: null }
    }
}

function buildScaleFilter(width, height, scale, sharpness, isVideo) {
    const cap = isVideo ? MAX_VIDEO_DIM : MAX_IMAGE_DIM
    const unsharp = SHARP_MAP[sharpness] || SHARP_MAP.medium

    if (width && height) {
        const rawW = width * scale
        const rawH = height * scale
        const factor = Math.min(1, cap / Math.max(rawW, rawH))
        const targetW = Math.max(2, 2 * Math.floor((rawW * factor) / 2))
        const targetH = Math.max(2, 2 * Math.floor((rawH * factor) / 2))
        return {
            filter: `scale=${targetW}:${targetH}:flags=lanczos,unsharp=${unsharp}`,
            resolutionText: `${width}x${height} -> ${targetW}x${targetH}`
        }
    }

    return {
        filter: `scale=iw*${scale}:-2:flags=lanczos,unsharp=${unsharp}`,
        resolutionText: `${scale}x (auto)`
    }
}

async function runUpscale({ source, scale, sharpness, workDir }) {
    const ffmpegBin = process.env.FFMPEG_PATH || 'ffmpeg'
    let buffer
    let isVideo = false

    if (source.kind === 'url') {
        const res = await fetch(source.url)
        if (!res.ok) throw new Error(`Gagal mengunduh media dari URL (HTTP ${res.status})`)
        const ct = String(res.headers.get('content-type') || '').toLowerCase()
        isVideo = ct.startsWith('video/') || /\.(mp4|mov|webm|mkv)(\?|$)/i.test(source.url)
        buffer = Buffer.from(await res.arrayBuffer())
    } else {
        isVideo = source.kind === 'video'
        const downloaded = await downloadMediaMessage(
            source.targetMessage,
            'buffer',
            {},
            { reuploadRequest: async () => Buffer.alloc(0) }
        )
        buffer = Buffer.isBuffer(downloaded) ? downloaded : Buffer.from(downloaded)
    }

    if (!buffer || !buffer.length) {
        throw new Error('File media kosong atau gagal diunduh.')
    }

    const inputPath = path.join(workDir, isVideo ? 'input.mp4' : 'input.jpg')
    const outputPath = path.join(workDir, isVideo ? 'output_hd.mp4' : 'output_hd.png')
    await writeFile(inputPath, buffer)

    const dims = await probeDimensions(ffmpegBin, inputPath)
    const { filter, resolutionText } = buildScaleFilter(dims.width, dims.height, scale, sharpness, isVideo)

    const args = isVideo
        ? [
            '-y',
            '-i', inputPath,
            '-vf', filter,
            '-c:v', 'libx264',
            '-crf', '18',
            '-preset', 'fast',
            '-pix_fmt', 'yuv420p',
            '-c:a', 'aac',
            '-b:a', '128k',
            '-movflags', '+faststart',
            outputPath
        ]
        : [
            '-y',
            '-i', inputPath,
            '-vf', filter,
            '-frames:v', '1',
            outputPath
        ]

    await execFileAsync(ffmpegBin, args, { maxBuffer: 50 * 1024 * 1024 })
    const outBuffer = await readFile(outputPath)

    return {
        outBuffer,
        isVideo,
        resolutionText
    }
}

async function handler(m, { sock }) {
    const workDir = await mkdtemp(path.join(os.tmpdir(), 'aiosite-hd-'))
    try {
        const jid = m.key.remoteJid
        const rawText = getRawText(m)
        const source = resolveMediaSource(m, rawText)

        if (!source) {
            await m.reply(
                `Kirim atau balas *foto / video* (atau sertakan URL) dengan perintah:\n` +
                `• ${pluginConfig.example}\n\n` +
                `Skala: *2x*, *4x*\n` +
                `Ketajaman: *low*, *medium*, *high*`
            )
            return
        }

        const { scale, sharpness } = parseOptions(rawText)
        await m.reply(`⏳ Memproses HD (${scale}x • tajam: ${sharpness})...`)

        const result = await runUpscale({ source, scale, sharpness, workDir })
        const caption =
            `✅ *HD Upscale Selesai*\n` +
            `• Skala: *${scale}x*\n` +
            `• Ketajaman: *${sharpness}*\n` +
            `• Resolusi: *${result.resolutionText}*`

        if (result.isVideo) {
            await sock.sendMessage(
                jid,
                { video: result.outBuffer, mimetype: 'video/mp4', caption },
                { quoted: m }
            )
        } else {
            await sock.sendMessage(
                jid,
                { image: result.outBuffer, caption },
                { quoted: m }
            )
        }
    } catch (error) {
        console.error('AIOSITE HD Plugin Error:', error)
        await m.reply('❌ *GAGAL*\n\n> ' + error.message)
    } finally {
        await rm(workDir, { recursive: true, force: true }).catch(() => {})
    }
}

export { pluginConfig as config, handler }