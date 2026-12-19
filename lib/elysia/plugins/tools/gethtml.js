import axios from 'axios'

const config = {
    name: 'gethtml',
    alias: ['html', 'sourcehtml', 'getcode'],
    category: 'tools',
    description: 'Mengambil source code HTML dari sebuah website',
    usage: '.gethtml <url>',
    example: '.gethtml https://example.com',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 10,
    energi: 2,
    isEnabled: true
}

async function handler(m, { sock, args }) {
    try {
        const url = args?.join(' ').trim()

        if (!url) {
            await m.react('❌')
            return m.reply(
                `*❌ Format Salah!*\n\n` +
                `Contoh:\n*${m.prefix}${m.command} https://example.com*\n\n` +
                `Masukkan URL website yang ingin diambil source HTML-nya.`
            )
        }

        if (!/^https?:\/\/.+/i.test(url)) {
            await m.react('❌')
            return m.reply(
                `*❌ URL Tidak Valid!*\n\n` +
                `Gunakan URL yang diawali dengan:\nhttps:// atau http://`
            )
        }

        await m.react('⏳')
        const { key } = await sock.sendMessage(m.chat, {
            text:
                `╭━━━〔 🌐 GET HTML 〕━━⬣\n` +
                `┃\n` +
                `┃ ⏳ Sedang mengambil source HTML...\n` +
                `┃ Mohon tunggu beberapa saat.\n` +
                `┃\n` +
                `╰━━━━━━━━━━━━━━━━⬣`
        }, { quoted: m })

        let html = ''
        let target = url

        try {
            const { data } = await axios.get('https://api.synoxcloud.xyz/tools/getcodehtml', {
                params: { url },
                timeout: 60000
            })

            if (data && (data.status || data.result)) {
                html = data.result?.source || data.source || data.html || (typeof data === 'string' ? data : '')
                target = data.result?.url || url
            }
        } catch (apiErr) {
            // Fallback langsung menggunakan axios standar jika API utama gagal atau mengembalikan 404/Application not found
            const fallbackRes = await axios.get(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                },
                timeout: 30000
            })
            html = typeof fallbackRes.data === 'string' ? fallbackRes.data : JSON.stringify(fallbackRes.data, null, 2)
        }

        if (!html || html.length < 10) {
            await m.react('❌')
            return sock.sendMessage(m.chat, {
                text: `*❌ Gagal mengambil source HTML!*\n\nServer target menolak akses atau mengembalikan respons kosong.`,
                edit: key
            })
        }

        const fileName = `Source-${Date.now()}.html`

        await sock.sendMessage(m.chat, {
            text:
                `✅ *SOURCE HTML BERHASIL DIAMBIL*\n\n` +
                `╭━━━〔 📋 DETAIL 〕━━⬣\n` +
                `┃ 🌐 URL\n` +
                `┃ ${target}\n` +
                `┃\n` +
                `┃ 📄 File\n` +
                `┃ ${fileName}\n` +
                `┃\n` +
                `┃ 📏 Size\n` +
                `┃ ${(Buffer.byteLength(html) / 1024).toFixed(2)} KB\n` +
                `╰━━━━━━━━━━━━━━━━⬣\n\n` +
                `📥 _Mengirim file..._`,
            edit: key
        })

        await sock.sendMessage(m.chat, {
            document: Buffer.from(html, 'utf8'),
            fileName,
            mimetype: 'text/html',
            caption:
                `✅ *SOURCE HTML SIAP*\n` +
                `🌐 ${target}\n` +
                `📏 ${(Buffer.byteLength(html) / 1024).toFixed(2)} KB`
        }, { quoted: m })

        const copyText = html.length > 4000 ? html.slice(0, 4000) : html
        await sock.sendMessage(m.chat, {
            text:
                `📋 *SOURCE HTML (potongan untuk copy manual)*\n\n` +
                `\`\`\`${copyText}\`\`\`` +
                (html.length > 4000
                    ? `\n\n⚠️ Source terlalu panjang, hanya 4000 karakter pertama ditampilkan. Gunakan file di atas untuk isi lengkap.`
                    : '')
        }, { quoted: m })

        await m.react('✅')
    } catch (error) {
        console.error(`[${config.name}] FATAL:`, error)
        await m.react('❌')
        await m.reply(`*❌ Terjadi Kesalahan!*\n\n${error.response?.data?.message || error.message}`)
    }
}

export { config, handler }