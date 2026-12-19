import axios from 'axios'
import * as cheerio from 'cheerio'

const pluginConfig = {
    name: 'getlinktree',
    alias: ['lt', 'linktree'],
    category: 'tools',
    description: 'Mengambil semua link dari halaman Linktree',
    usage: '.linktree <url_linktree>',
    example: '.linktree https://linktr.ee/username',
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
        if (!text || !text.includes('linktr.ee')) {
            return await m.reply('❌ *SALAH FORMAT*\n\n> Masukkan URL Linktree yang valid, contoh: `.linktree https://linktr.ee/namaprofil`')
        }

        await m.reply('⏳ Sedang mengambil data dari Linktree...')

        const { data } = await axios.get(text, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
            }
        })
        
        const $ = cheerio.load(data)
        const links = []

        // Mengambil semua elemen link di halaman Linktree
        $('a[href]').each((_, element) => {
            const href = $(element).attr('href')
            const title = $(element).text().trim()
            
            // Filter link eksternal yang valid
            if (href && href.startsWith('http') && !href.includes('linktr.ee')) {
                links.push(`• *${title || 'Link'}*\n  └ ${href}`)
            }
        })

        if (links.length === 0) {
            return await m.reply('❌ Tidak dapat menemukan link di halaman tersebut.')
        }

        const resultText = `🔗 *LINKTREE EXTRACTOR*\n\n${links.join('\n\n')}`
        await m.reply(resultText)

    } catch (error) {
        console.error('Linktree Plugin Error:', error)
        await m.reply('❌ *GAGAL*\n\n> ' + error.message)
    }
}

export { pluginConfig as config, handler }