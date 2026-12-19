const pluginConfig = {
    name: 'xavrels',
    alias: ['xav', 'xtools'],
    category: 'tools',
    description: 'Scrape semua tool dari XAVRELS MULTITOOLS',
    usage: '.xavrels',
    example: '.xavrels',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 1,
    isEnabled: true
}

const BASE_URL = 'https://xavrels-multitools.vercel.app'

// Daftar semua tool statis dari web
const TOOLS = [
    { no: '01', cat: 'IMAGE',    name: 'HD IMAGE',           desc: 'Naikkan resolusi gambar via link/upload' },
    { no: '02', cat: 'IMAGE',    name: 'REMOVE BG',          desc: 'Hilangkan background via link/upload' },
    { no: '03', cat: 'SOCIAL',   name: 'WA CHANNEL REACT',   desc: 'Kirim request reaksi postingan channel WhatsApp' },
    { no: '04', cat: 'DISCOVER', name: 'PINTEREST SEARCH',   desc: 'Cari referensi visual dari keyword' },
    { no: '05', cat: 'MUSIC',    name: 'MUSIC FINDER',       desc: 'Cari lagu, artis, tautan' },
    { no: '06', cat: 'PRESET',   name: 'AM PRESET FINDER',   desc: 'Cari preset Alight Motion dari link TikTok' },
    { no: '07', cat: 'PREMIUM',  name: 'AMPREM V2',          desc: 'Lanjut via bot Telegram dengan guard kredit' },
    { no: '08', cat: 'FUN',      name: 'RANDOM CECAN',       desc: 'Gacha foto cewek cantik berbagai negara' },
    { no: '09', cat: 'FUN',      name: 'GEN LOBBY FF',       desc: 'Generate kartu profil Free Fire solo' },
    { no: '10', cat: 'FUN',      name: 'GEN DUO FF',         desc: 'Generate kartu profil Free Fire duo' },
    { no: '11', cat: 'FUN',      name: 'BRAT VID',           desc: 'Generate video teks Brat bergerak' },
    { no: '12', cat: 'FUN',      name: 'GEN DANA',           desc: 'Generate gambar saldo Dana' },
    { no: '13', cat: 'FUN',      name: 'GEN OVO',            desc: 'Generate gambar saldo OVO' },
    { no: '14', cat: 'AI LAB',   name: 'FACESWAP',           desc: 'Tukar wajah antara 2 foto' },
    { no: '15', cat: 'IMAGE',    name: 'TO BLUR',            desc: 'Blur artistik pada gambar' },
    { no: '16', cat: 'DOWNLOAD', name: 'AIO DOWNLOADER',     desc: 'Download video/audio TikTok, IG, YouTube' },
    { no: '17', cat: 'FUN',      name: 'IQC GENERATOR',      desc: 'Screenshot chat WA ala iPhone dari teks custom' },
    { no: '18', cat: 'IMAGE',    name: 'TO BOOM',            desc: 'Hapus background + efek ledakan' }
]

async function fetchHTML(url) {
    const res = await fetch(url, {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'id-ID,id;q=0.9,en;q=0.8'
        }
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.text()
}

function extractMeta(html) {
    const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() || '-'
    const ogTitle = html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']*)["']/i)?.[1]
    const ogDesc = html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']*)["']/i)?.[1]
    const description = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i)?.[1]
    return { title, ogTitle, ogDesc, description }
}

function buildToolList() {
    let txt = '╭━━━〔 🛠️ XAVRELS TOOLS 〕━━━╮\n'
    let lastCat = ''
    for (const t of TOOLS) {
        if (t.cat !== lastCat) {
            txt += `┃\n┃ ✦ *${t.cat}*\n`
            lastCat = t.cat
        }
        txt += `┃ ${t.no}. *${t.name}*\n┃    └ ${t.desc}\n`
    }
    txt += '┃\n╰━━━━━━━━━━━━━━━━━━━━╯'
    return txt
}

async function handler(m, { sock }) {
    try {
        const args = (m.text || '').trim().split(/\s+/).slice(1)
        const sub = (args[0] || '').toLowerCase()

        if (!sub || sub === 'list') {
            const toolsText = buildToolList()
            const caption =
                `# XAVRELS MULTITOOLS\n\n` +
                `🌐 *URL:* ${BASE_URL}\n` +
                `📦 *Total:* ${TOOLS.length} tool aktif\n` +
                `🔒 *Keamanan:* Server-side API (key tidak bocor ke browser)\n\n` +
                toolsText +
                `\n\n📌 *Cara pakai:*\n` +
                `• \`.xavrels meta\` → ambil title & meta web\n` +
                `• \`.xavrels html\` → ambil raw HTML\n` +
                `• \`.xavrels <nama tool>\` → info detail tool\n\n` +
                `✅ scrape selesai`

            await sock.sendMessage(m.chat, { text: caption }, { quoted: m })
            return
        }

        if (sub === 'meta') {
            const html = await fetchHTML(BASE_URL)
            const meta = extractMeta(html)
            const txt =
                `# META XAVRELS\n\n` +
                `📄 *Title:* ${meta.title}\n` +
                `🏷️ *OG Title:* ${meta.ogTitle || '-'}\n` +
                `📝 *OG Desc:* ${meta.ogDesc || '-'}\n` +
                `📋 *Desc:* ${meta.description || '-'}\n` +
                `📏 *HTML Size:* ${html.length.toLocaleString()} bytes\n\n` +
                `✅ meta berhasil diambil`
            await sock.sendMessage(m.chat, { text: txt }, { quoted: m })
            return
        }

        if (sub === 'html') {
            const html = await fetchHTML(BASE_URL)
            await sock.sendMessage(m.chat, {
                document: Buffer.from(html),
                mimetype: 'text/html',
                fileName: 'xavrels.html',
                caption: `# RAW HTML XAVRELS\n\n📏 ${html.length.toLocaleString()} bytes\n✅ file terkirim`
            }, { quoted: m })
            return
        }

        // pencarian tool
        const q = args.join(' ').toLowerCase()
        const found = TOOLS.filter(t =>
            t.name.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q)
        )

        if (!found.length) {
            await m.reply(
                `# TOOL TIDAK DITEMUKAN\n\n` +
                `❌ Tidak ada tool dengan keyword: *${q}*\n` +
                `📌 Coba \`.xavrels\` untuk lihat daftar lengkap.\n\n` +
                `✅ pencarian selesai`
            )
            return
        }

        let txt = `# HASIL PENCARIAN: ${q}\n\n`
        for (const t of found) {
            txt += `▧ *${t.name}* [${t.cat}]\n`
            txt += `   ${t.desc}\n`
            txt += `   🔗 ${BASE_URL}\n\n`
        }
        txt += `✅ ${found.length} tool ditemukan`
        await sock.sendMessage(m.chat, { text: txt }, { quoted: m })

    } catch (error) {
        console.error('Xavrels Plugin Error:', error)
        await m.reply('❌ *GAGAL*\n\n> ' + error.message)
    }
}

export { pluginConfig as config, handler }