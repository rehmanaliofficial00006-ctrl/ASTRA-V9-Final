import axios from 'axios'
import * as cheerio from 'cheerio'

const pluginConfig = {
    name: 'getlynkid',
    alias: ['lynk', 'lynkid'],
    category: 'tools',
    description: 'Mengambil semua link dari halaman Lynk.id',
    usage: '.lynkid <url_lynkid>',
    example: '.lynkid https://lynk.id/username',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 1,
    isEnabled: true
}

async function handler(m, { sock, text }) {
    try {
        if (!text || !text.includes('lynk.id')) {
            return await m.reply('❌ *SALAH FORMAT*\n\n> Masukkan URL Lynk.id yang valid, contoh: `.lynkid https://lynk.id/namaprofil`')
        }

        await m.reply('⏳ Sedang mengambil data dari Lynk.id...')

        const response = await axios.get(text, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        })

        const $ = cheerio.load(response.data)
        const links = []

        // Mengambil link dari struktur elemen Lynk.id
        $('a[href]').each((_, element) => {
            const href = $(element).attr('href')
            const title = $(element).text().trim()

            // Filter link agar tidak mengambil navigasi internal / sistem Lynk.id
            if (
                href && 
                href.startsWith('http') && 
                !href.includes('lynk.id/auth') && 
                !href.includes('lynk.id/privacy') &&
                !href.includes('lynk.id/terms')
            ) {
                // Hindari duplikasi link
                if (!links.some(l => l.href === href)) {
                    links.push({
                        title: title || 'Tanpa Judul',
                        href: href
                    })
                }
            }
        })

        if (links.length === 0) {
            return await m.reply('❌ Tidak menemukan link di halaman Lynk.id tersebut.')
        }

        let resultText = `🔗 *LYNK.ID EXTRACTOR*\n\n`
        resultText += links.map((item, index) => `${index + 1}. *${item.title}*\n   └ ${item.href}`).join('\n\n')

        await m.reply(resultText)

    } catch (error) {
        console.error('Lynk.id Plugin Error:', error)
        await m.reply('❌ *GAGAL*\n\n> ' + error.message)
    }
}

export { pluginConfig as config, handler }