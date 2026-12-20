'use strict'
const { Api } = require('telegram')

function tool(usage, desc, run) { return { usage, desc, run } }

async function textPdf(value) {
  const PDF = require('pdfkit')
  const pdf = new PDF({ size: 'A4', margin: 50 })
  const chunks = []
  const done = new Promise((resolve, reject) => {
    pdf.on('data', buf => chunks.push(buf))
    pdf.on('end', () => resolve(Buffer.concat(chunks)))
    pdf.on('error', reject)
  })
  pdf.font(require.resolve('../../assets/fonts/Outfit-Bold.ttf')).fontSize(13).text(value, { lineGap: 4 })
  pdf.end()
  return done
}

const extra = {
  askai: tool('<question>', 'Ask the configured ASTRA AI providers', async ({text,reply}) => {
    if (!text) return reply('Misaal • .askai Explain gravity')
    const result = await require('../safefetch').askAIWithFallback(text.slice(0,2800))
    return reply(result.ok ? require('../security').redactSecrets(result.text) : 'AI provider unavailable. Check configured API keys.')
  }),
  save: tool('<text> or reply', 'Copy text to Saved Messages', async ({ client, text, source, reply }) => {
    const value = text || source?.message
    if (!value) return reply('Kisi text message par .save reply karein.')
    await client.sendMessage('me', { message: '🔖 ' + value.slice(0,4000), parseMode:false, linkPreview:false })
    return reply('Saved Messages mein save ho gaya.')
  }),
  remind: tool('10m <text>', 'Telegram reminder in Saved Messages', async ({ client, text, reply }) => {
    const m = /^(\d{1,5})(m|h|d)\s+([\s\S]+)$/i.exec(text)
    const seconds = m && Number(m[1]) * ({m:60,h:3600,d:86400})[m[2].toLowerCase()]
    if (!seconds || seconds > 365 * 86400) return reply('Misaal • .remind 15m Call Ali  •  1 minute se 365 din tak')
    await client.sendMessage('me', {
      message:'⏰ ' + m[3].slice(0,4000), schedule:Math.floor(Date.now()/1000) + seconds,
      parseMode:false, linkPreview:false
    })
    return reply('Reminder Saved Messages mein schedule ho gaya.')
  }),
  poll: tool('Question | Option A | Option B', 'Anonymous Telegram poll', async ({ client, peer, text, reply }) => {
    const [question,...options] = text.split('|').map(x => x.trim())
    if (!question || question.length > 255 || options.length < 2 || options.length > 10 ||
        new Set(options).size !== options.length || options.some(s => !s || s.length > 100))
      return reply('Misaal • .poll Chai ya coffee? | Chai | Coffee  •  2–10 options')
    const rich = text => new Api.TextWithEntities({text, entities:[]})
    const poll = new Api.Poll({ id:0, question:rich(question),
      answers:options.map((s,i) => new Api.PollAnswer({text:rich(s), option:Buffer.from([i])})) })
    await client.sendFile(peer, { file:new Api.InputMediaPoll({poll}) })
  }),
  fileinfo: tool('reply to a file', 'File name, type and size without downloading', async ({ source, reply }) => {
    const f = source?.file
    if (!f) return reply('File, photo ya video par .fileinfo reply karein.')
    return reply([f.name || 'Telegram media', f.mimeType, Math.ceil(Number(f.size || 0)/1024) + ' KB',
      f.width && f.height && f.width + ' × ' + f.height, f.duration && f.duration + ' sec'].filter(Boolean).join('\n'))
  }),
  textfile: tool('<text> or reply', 'Save text as a UTF-8 document', async ({ source, text, upload, reply }) => {
    const value = text || source?.message
    return value ? upload(Buffer.from(value),'ASTRA.txt') : reply('Misaal • .textfile Meeting notes')
  }),
  pdf: tool('<text> or reply', 'Make a PDF document from text', async ({ source,text,upload,reply }) => {
    const value = text || source?.message
    return value ? upload(await textPdf(value),'ASTRA.pdf') : reply('Misaal • .pdf Meeting notes')
  }),
  img2pdf: tool('reply to a photo', 'Convert a photo to a single-page PDF', async ({ readMedia,upload,reply }) => {
    const m = await readMedia(['imageMessage','stickerMessage'])
    if (!m) return reply('Photo par .img2pdf reply karein.')
    const pdf = await require('pdf-lib').PDFDocument.create()
    const img = await pdf.embedJpg(await require('sharp')(m.buffer,{limitInputPixels:40000000}).rotate()
      .resize(2400,2400,{ fit:'inside', withoutEnlargement:true }).flatten({background:'white'}).jpeg().toBuffer())
    const scale = Math.min(595/img.width,842/img.height)
    const { width,height } = img.scale(scale)
    pdf.addPage([width,height]).drawImage(img,{width,height})
    return upload(Buffer.from(await pdf.save()),'photo.pdf')
  }),
  ocr: tool('reply to an image', 'Read English text from a photo', async ({ readMedia,reply }) => {
    const m = await readMedia(['imageMessage'])
    if (!m) return reply('Photo par .ocr reply karein.')
    const data = await require('../kit').queue(async () => {
      const result = await require('tesseract.js').recognize(m.buffer, 'eng')
      return result.data.text.trim()
    })
    return reply(data || 'Text nahi mila.')
  }),
  cleanlink: tool('<URL>', 'Remove tracking parameters', async ({ text,reply }) => {
    let url
    try { url = new URL(text) } catch {}
    if (!url || !/^https?:$/.test(url.protocol) || url.username || url.password) return reply('Misaal • .cleanlink https://example.org/?utm_source=chat')
    for (const key of [...url.searchParams.keys()]) if (/^(utm_.*|fbclid|gclid|igshid|msclkid|mc_cid|mc_eid)$/i.test(key)) url.searchParams.delete(key)
    return reply(url.href)
  }),
  worldclock: tool('[Asia/Karachi Europe/London]', 'Compare up to eight time zones', ({ text,reply }) => {
    const zones = (text || 'Asia/Karachi Asia/Dubai Europe/London America/New_York').split(/\s+/).slice(0,8)
    const now = new Date()
    return reply(zones.map(zone => {
      try { return zone + '  •  ' + now.toLocaleString('en-GB',{timeZone:zone,dateStyle:'medium',timeStyle:'short'}) }
      catch { return zone + '  •  invalid time zone' }
    }).join('\n'))
  })
}
module.exports = { extra }
