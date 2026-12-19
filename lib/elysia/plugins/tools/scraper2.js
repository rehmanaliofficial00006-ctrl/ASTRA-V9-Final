/**
 * Name     : Auto Scraper AI 2 (scraper2)
 * Author   : Elysia
 * Adaptasi : Elysia (ESM)
 */

import axios from 'axios'

// key ini di gunakan semua user, limit akan lebih cepat habis dan plugin tidak berfungsi
// Jika mau Buat akun di https://rizkyrohan.ai.id dan ambil key nya
global.kyzoapi = {
	url: 'https://rizkyrohan.ai.id',
	key: 'rohanb55f1d710e70f689'
}

const BASE_URL = 'https://rizkyrohan.ai.id'
const POLL_MS = 4000
const MAX_WAIT_MS = 20 * 60 * 1000
const MAX_POLL_ERRORS = 5

const pluginConfig = {
	name: 'scraper2',
	alias: ['autoscraper2'],
	category: 'tools',
	description: 'Buat scraper otomatis dari URL website via AI',
	usage: '.scraper2 <url> | <instruksi> | <contoh input>',
	example: '.scraper2 https://example.com',
	isOwner: false,
	isPremium: false,
	isGroup: false,
	isPrivate: false,
	cooldown: 10,
	energi: 1,
	isEnabled: true
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function getApi() {
	const api = global.kyzoapi || {}
	return {
		url: String(api.url || BASE_URL).replace(/\/+$/, ''),
		key: api.key || 'rohanb55f1d710e70f689'
	}
}

function isHttpUrl(value) {
	try {
		return ['http:', 'https:'].includes(new URL(value).protocol)
	} catch {
		return false
	}
}

function parseArgs(text) {
	const parts = text.split('|').map((p) => p.trim())
	let url = ''
	let rest = []

	const urlIndex = parts.findIndex(isHttpUrl)
	if (urlIndex !== -1) {
		url = parts[urlIndex]
		rest = parts.filter((_, i) => i !== urlIndex)
	} else {
		const found = text.match(/https?:\/\/[^\s|]+/i)
		if (found) {
			url = found[0]
			rest = text
				.replace(found[0], '')
				.split('|')
				.map((p) => p.trim())
		}
	}

	let instruction = rest[0] || ''
	let sampleInput = rest[1] || ''

	if (instruction && !sampleInput && isHttpUrl(instruction)) {
		sampleInput = instruction
		instruction = ''
	}

	return { url, instruction, sampleInput }
}

const fmtTime = (sec) => {
	const s = Math.max(0, Math.round(sec))
	return s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`
}

async function handler(m, extra = {}) {
	const conn = extra.sock || extra.conn || m.conn || globalThis.conn || globalThis.sock
	const usedPrefix = extra.prefix || extra.usedPrefix || m.prefix || '.'
	const text = String(extra.text ?? (Array.isArray(m.args) ? m.args.join(' ') : '') ?? m.text ?? '')
	const reply = extra.reply || ((t) => m.reply(t))
	const wm = globalThis.wm || 'By Abdul MD | Elysia'

	const usage =
		'Masukkan URL website.\n\n' +
		'Contoh:\n' +
		`${usedPrefix}scraper2 https://example.com\n` +
		`${usedPrefix}scraper2 https://chatai.com | ambil chat ai nya | hai\n` +
		`${usedPrefix}scraper2 https://anime.com | ambil search, detail, dan link stream | one piece\n` +
		`${usedPrefix}scraper2 https://igdl.com | ambil downloader nya | https://www.instagram.com/p/xxxxx\n` +
		`${usedPrefix}scraper2 https://igdl.com ambil downloader nya\n` +
		`${usedPrefix}scraper2 https://chatai.com | | hai\n\n✨ ${wm}`

	if (!text?.trim()) return reply(usage)

	const { url: link, instruction, sampleInput } = parseArgs(text)
	if (!link) return reply('URL website tidak ditemukan.\n\n' + usage)

	let target
	try {
		target = new URL(link)
	} catch {
		return reply(`URL tidak valid.\n\n✨ ${wm}`)
	}

	const api = getApi()
	if (!api.key) return reply(`global.kyzoapi.key belum diatur.\n\n✨ ${wm}`)

	let sent = null
	let lastText = ''

	const show = async (body) => {
		const finalBody = `${body}\n\n✨ ${wm}`
		if (finalBody === lastText) return
		lastText = finalBody
		try {
			if (!sent) {
				sent = await conn.sendMessage(m.chat, { text: finalBody }, { quoted: m })
			} else {
				await conn.sendMessage(m.chat, { text: finalBody, edit: sent.key })
			}
		} catch {}
	}

	const header =
		`*SCRAPER2*\n` +
		`Web: ${target.hostname}\n` +
		(instruction ? `Instruksi: ${instruction}\n` : '') +
		(sampleInput ? `Input: ${sampleInput.slice(0, 100)}\n` : '')

	let reacted = false
	try {
		await conn.sendMessage(m.chat, { react: { text: '⏱️', key: m.key } })
		reacted = true
	} catch {}

	try {
		await show(`${header}\nMembuat job...`)

		let jobId = ''
		try {
			const { data } = await axios.post(
				`${api.url}/api/autoscraper-create`,
				{ link, instruksi: instruction, input: sampleInput },
				{
					params: { key: api.key },
					headers: { 'Content-Type': 'application/json' },
					timeout: 30000,
					validateStatus: () => true
				}
			)
			if (!data?.status || !data?.job) {
				await show(`${header}\nGagal membuat job:\n${data?.message || 'respons tidak valid'}`)
				return
			}
			jobId = data.job
		} catch (error) {
			await show(`${header}\nGagal menghubungi API: ${error.message}`)
			return
		}

		await show(`${header}Job: ${jobId}\n\nMenunggu proses...`)

		const startedAt = Date.now()
		let errors = 0
		let final = null

		while (Date.now() - startedAt < MAX_WAIT_MS) {
			await sleep(POLL_MS)

			let data
			try {
				const res = await axios.get(`${api.url}/api/autoscraper-status`, {
					params: { key: api.key, job: jobId },
					timeout: 20000,
					validateStatus: () => true
				})
				data = res.data
				errors = 0
			} catch {
				if (++errors >= MAX_POLL_ERRORS) {
					await show(
						`${header}Job: ${jobId}\n\nGagal mengecek status berulang kali. Cek manual lewat endpoint autoscraper-status (job: ${jobId}).`
					)
					return
				}
				continue
			}

			if (data?.status === 'proses') {
				const riwayat = (data.riwayat || []).map((r) => `• ${r.step}`).join('\n')
				await show(
					`${header}Job: ${jobId}\n\n` +
						`*${data.step}*\n` +
						`Langkah ke-${data.total_step} • ${fmtTime(data.berjalan_detik)}\n` +
						(riwayat ? `\nRiwayat:\n${riwayat}` : '')
				)
				continue
			}

			final = data
			break
		}

		if (!final) {
			await show(
				`${header}Job: ${jobId}\n\nMelebihi batas waktu tunggu ${MAX_WAIT_MS / 60000} menit. Job mungkin masih berjalan di server.`
			)
			return
		}

		if (final.status !== true) {
			await show(
				`${header}Job: ${jobId}\n\n✗ Gagal${final.step ? ` (${final.step})` : ''}:\n${final.message || 'tidak diketahui'}`
			)
			return
		}

		const results = Array.isArray(final.result) ? final.result : []
		await show(`${header}Job: ${jobId}\n\n✓ Selesai, mengirim ${results.length} file...`)

		const failedSend = []
		for (const [i, item] of results.entries()) {
			let buffer = null

			if (item.url) {
				try {
					const res = await axios.get(item.url, {
						responseType: 'arraybuffer',
						timeout: 60000,
						maxContentLength: 20 * 1024 * 1024
					})
					buffer = Buffer.from(res.data)
				} catch {}
			}
			if (!buffer && item.code) buffer = Buffer.from(item.code, 'utf8')

			if (!buffer) {
				failedSend.push(item)
				continue
			}

			const baseName = String(
				item.name === 'cloudflare' ? 'cloudflare' : item.file || `scraper-${item.name}`
			).replace(/\.(cjs|js|txt)$/i, '')
			const fileName = `${baseName}.cjs`

			const status =
				item.name === 'cloudflare'
					? 'helper'
					: item.tes_berhasil
						? 'berhasil'
						: 'bermasalah, lihat komentar di bawah kode'

			await conn.sendMessage(
				m.chat,
				{
					document: buffer,
					mimetype: 'text/javascript',
					fileName,
					caption:
						`SCRAPER2 (${i + 1}/${results.length})\n\n` +
						`Web: ${target.hostname}\n` +
						`Scraper: ${item.name}\n` +
						`Tujuan: ${item.tujuan || '-'}\n` +
						`Status tes: ${status}` +
						(item.url ? `\nLink: ${item.url}` : '') +
						`\n\n✨ ${wm}`
				},
				{ quoted: m }
			)
		}

		const list = results
			.map(
				(r, i) =>
					`${i + 1}. ${r.name} ${r.name === 'cloudflare' ? '•' : r.tes_berhasil ? '✓' : '!'} — ${r.tujuan || '-'}`
			)
			.join('\n')

		await show(
			`${header}Job: ${jobId}\n\n` +
				`✓ *Proses selesai*\n` +
				`Cloudflare: ${final.cloudflare || '-'}\n` +
				`Turnstile: ${final.turnstile ? 'terdeteksi' : 'tidak terdeteksi'}\n\n` +
				`Scraper:\n${list}\n\n` +
				(final.penjelasan ? `Penjelasan:\n${final.penjelasan}\n\n` : '') +
				(failedSend.length ? `Gagal mengirim ${failedSend.length} file (cek link di API).\n` : '') +
				(final.catatan ? `Catatan: ${final.catatan}` : '')
		)
	} catch (error) {
		await show(`${header}\nScraper error:\n${error?.message || String(error)}`)
	} finally {
		if (reacted) {
			try {
				await conn.sendMessage(m.chat, { react: { text: '', key: m.key } })
			} catch {}
		}
	}
}

export { pluginConfig as config, handler }
export default handler