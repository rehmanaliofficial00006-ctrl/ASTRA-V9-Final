import axios from 'axios'
import * as cheerio from 'cheerio'

const pluginConfig = {
    name: 'getlinkbio',
    alias: ['lb', 'linkbio'],
    category: 'tools',
    description: 'Mengambil semua link dari halaman Linkbio.co',
    usage: '.linkbio <url_linkbio>',
    example: '.linkbio https://linkbio.co/username',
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
        if (!text || !text.includes('linkbio.co')) {
            return await m.reply('❌ *SALAH FORMAT*\n\n> Masukkan URL Linkbio.co yang valid, contoh: `.linkbio https://linkbio.co/namaprofil`')
        }

        await m.reply('⏳ Sedang mengambil data dari Linkbio.co...')

        const response = await axios.get(text, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        })

        const $ = cheerio.load(response.data)
        const links = []

        // Mengambil link dari elemen Linkbio.co
        $('a[href]').each((_, element) => {
            const href = $(element).attr('href')
            const title = $(element).text().trim().replace(/\s+/g, ' ')

            if (
                href && 
                href.startsWith('http') && 
                !href.includes('linkbio.co/privacy') &&
                !href.includes('linkbio.co/terms') &&
                !href.includes('linkbio.co/login')
            ) {
                // Mencegah link duplikat
                if (!links.some(l => l.href === href)) {
                    links.push({
                        title: title || 'Tanpa Judul',
                        href: href
                    })
                }
            }
        })

        if (links.length === 0) {
            return await m.reply('❌ Tidak menemukan link di halaman Linkbio.co tersebut.')
        }

        let resultText = `🔗 *LINKBIO.CO EXTRACTOR*\n\n`
        resultText += links.map((item, index) => `${index + 1}. *${item.title}*\n   └ ${item.href}`).join('\n\n')

        await m.reply(resultText)

    } catch (error) {
        console.error('Linkbio Plugin Error:', error)
        await m.reply('❌ *GAGAL*\n\n> ' + error.message)
    }
}

export { pluginConfig as config, handler }