'use strict'
const path = require('node:path'),
  fs = require('node:fs')
const state = require('./store'),
  { t } = require('./words')
const themes = [
  ['Royal Black', '#080b11', '#293346', '#f6d592', '♛', 'serif'],
  ['Neon Blue', '#030e2b', '#1232a2', '#59eeff', '✧', 'Outfit'],
  ['Cyberpunk', '#26063d', '#821455', '#f8ff43', '⚡', 'monospace'],
  ['Golden Premium', '#2b1402', '#75411e', '#ffda73', '✦', 'serif'],
  ['Dark Purple', '#150726', '#4e2388', '#e6baff', '☾', 'Outfit'],
  ['Ocean Blue', '#042334', '#04689a', '#89ffef', '≈', 'sans-serif'],
  ['Emerald Green', '#031b16', '#026249', '#8bf7c5', '❖', 'Outfit'],
  ['Minimal White', '#fff', '#e5edf8', '#1442a2', '◇', 'sans-serif'],
  ['Red Dragon', '#23030c', '#941522', '#ffc096', '◆', 'serif'],
  ['Pakistan Edition', '#00271a', '#07563d', '#ffffff', '☪', 'Outfit'],
]
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
function clip(value, max, tail = '') {
  const s = String(value ?? '')
  if (s.length <= max) return s
  let result = ''
  for (const { segment } of segmenter.segment(s)) {
    if (result.length + segment.length + tail.length > max) break
    result += segment
  }
  return result + tail
}
function number(s) {
  s = String(s ?? '').trim()
  const i = themes.findIndex(([name], j) => name.toLowerCase() === s.toLowerCase() || String(j + 1) === s)
  return i < 0 ? null : i + 1
}
const bgFile = (k) => require('../atomic').resolveDataPath('media', 'md8-' + state.key(k) + '.jpg')
async function background(ctx, k) {
  const f = bgFile(k)
  if (String(ctx.text).trim().toLowerCase() === 'reset') {
    if (fs.existsSync(f)) fs.unlinkSync(f)
    return true
  }
  const media = await require('../kit').getImage(ctx.sock, ctx.msg)
  if (!media) return false
  const buf = await require('sharp')(media.buffer, { limitInputPixels: 25000000 })
    .rotate()
    .resize(1080, 420)
    .jpeg({ quality: 86 })
    .toBuffer()
  require('../atomic').atomicWriteSync(f, buf)
  return true
}
async function avatar(sock, id) {
  let timer
  try {
    const url = await Promise.race([
      sock.profilePictureUrl(id, 'image'),
      new Promise((r) => {
        timer = setTimeout(r, 1800)
      }),
    ])
    if (!url || !/^https:\/\/(?:[\w-]+\.)*(?:whatsapp\.net|fbcdn\.net)\//i.test(url)) return
    const { buffer } = await require('../safefetch').fetchBuffer(url, {
      maxBytes: 1800000,
      timeout: 2400,
      maxRedirects: 1,
      retries: 0,
    })
    return await require('sharp')(buffer, { limitInputPixels: 10000000 }).resize(256, 256).png().toBuffer()
  } catch {
  } finally {
    clearTimeout(timer)
  }
}
let fonts = false
async function draw({ theme = 1, title, subtitle, detail, photo, bg, message, backdrop, initials = 'MD' }) {
  const { createCanvas, loadImage, GlobalFonts } = require('@napi-rs/canvas')
  if (!fonts) {
    for (const [family, file] of [
      ['Outfit', '../../assets/fonts/Outfit-Bold.ttf'],
      ['Inter', '../ext/font/Inter-SemiBold.otf'],
      ['Slant', '../ext/src/font/Roboto-BlackItalic.ttf'],
      [
        'Devanagari',
        '../../apihub/node_modules/@expo-google-fonts/noto-sans-devanagari/600SemiBold/NotoSansDevanagari_600SemiBold.ttf',
      ],
      [
        'Naskh',
        '../../apihub/node_modules/@expo-google-fonts/noto-naskh-arabic/600SemiBold/NotoNaskhArabic_600SemiBold.ttf',
      ],
      ['Code', '../ext/src/lib/haimiya-import/lib/canvas/font_mono.ttf'],
    ]) {
      const f = path.resolve(__dirname, file)
      if (fs.existsSync(f))
        try {
          GlobalFonts.registerFromPath(f, family)
        } catch {}
    }
    fonts = true
  }
  const cv = createCanvas(1080, 420),
    g = cv.getContext('2d')
  theme = number(theme) || 1
  const [label, dark, light, accent] = themes[theme - 1] || themes[0],
    ink = theme === 8 ? '#111b30' : '#ffffff'
  const gradient = g.createLinearGradient(0, 0, 950, 480)
  gradient.addColorStop(0, dark)
  gradient.addColorStop(1, light)
  g.fillStyle = gradient
  g.fillRect(0, 0, 1080, 420)
  const backgroundImage = bg && fs.existsSync(bgFile(bg)) ? bgFile(bg) : backdrop
  if (backgroundImage)
    try {
      g.globalAlpha = 0.34
      g.drawImage(await loadImage(backgroundImage), 0, 0, 1080, 420)
    } catch {}
  g.strokeStyle = accent
  g.lineWidth = 2
  g.globalAlpha = 0.2
  g.save()
  g.translate(935, 205)
  for (let i = 0; i < 24; i++) {
    g.beginPath()
    if (theme === 6) {
      g.moveTo(-1050, i * 12)
      g.bezierCurveTo(-630, -300 + i * 17, -500, 300 + i * 10, 200, i * 15)
    } else if (theme === 2 || theme === 8) g.arc(0, 0, 135 + i * 14, 0, Math.PI * 2)
    else {
      g.rotate(0.035 * theme)
      g.rect(-140 - i * 5, -140 - i * 5, 280 + 10 * i, 280 + 10 * i)
    }
    g.stroke()
  }
  g.restore()
  g.globalAlpha = 1
  g.lineWidth = (theme % 4) + 2
  g.strokeStyle = accent
  g.beginPath()
  g.roundRect(17, 17, 1046, 386, theme * 3)
  g.stroke()
  const txt = (s, y, size, color, f = 'Inter', w = 665) => {
    g.fillStyle = color
    const raw = String(s ?? '').replace(/[\r\n\t]/g, ' ')
    const arabic = /\p{Script=Arabic}/u.test(raw)
    let clean = clip(raw, 100, '…')
    const face = arabic ? 'Naskh' : /\p{Script=Devanagari}/u.test(raw) ? 'Devanagari' : f
    const min = Math.floor(size * 0.72)
    for (let px = size; px >= min; px--) {
      g.font = px + 'px ' + face + ', Inter, Naskh, Devanagari, sans-serif'
      if (g.measureText(clean).width <= w) break
    }
    if (g.measureText(clean).width > w) {
      const parts = Array.from(segmenter.segment(clean), (x) => x.segment)
      while (parts.length && g.measureText(parts.join('') + '…').width > w) parts.pop()
      clean = parts.join('') + '…'
    }
    g.fillText(clean, 66, y, w)
  }
  const display = [
    'Outfit',
    'Inter',
    'Code',
    'Slant',
    'Outfit',
    'Slant',
    'Inter',
    'Inter',
    'Slant',
    'Outfit',
  ][theme - 1]
  txt(label.toUpperCase() + '    /    08', 81, 23, accent, 'Inter')
  g.fillStyle = accent
  g.fillRect(66, 99, 58, 4)
  txt(title, 185, 76, ink, display)
  txt(subtitle, 249, 37, ink)
  txt(detail, 305, 26, accent, 'Inter')
  txt(message || 'A B D U L    /    M D', 360, message ? 26 : 18, ink, 'Inter')
  g.save()
  g.beginPath()
  g.arc(876, 210, 128, 0, Math.PI * 2)
  g.strokeStyle = accent
  g.lineWidth = 7
  g.stroke()
  g.clip()
  g.fillStyle = dark
  g.fillRect(740, 74, 272, 272)
  let img
  try {
    if (photo) img = await loadImage(photo)
  } catch {}
  if (img) g.drawImage(img, 748, 82, 256, 256)
  else {
    g.textAlign = 'center'
    g.font = 'bold 100px Outfit'
    g.fillStyle = accent
    g.fillText(initials, 876, 245, 205)
  }
  g.restore()
  return cv.encode('jpeg', 88)
}
async function send(ctx, body, actions = [], rows = [], image, mentions = []) {
  const { sock, from, msg, prefix = '.' } = ctx
  const buttons = actions.map(([display_text, id]) => ({
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({ display_text, id: prefix + id }),
  }))
  if (rows.length)
    buttons.unshift({
      name: 'single_select',
      buttonParamsJson: JSON.stringify({
        title: t(ctx, 'choose'),
        sections: [
          {
            title: 'Abdul MD',
            rows: rows.map(([title, id]) => ({ title: clip(title, 24, '…'), id: prefix + id })),
          },
        ],
      }),
    })
  const text = actions.length
    ? body + '\n\n' + actions.map(([s, id]) => s + '  ' + prefix + id).join('   ·   ')
    : body
  if (
    !ctx.textOnly &&
    ctx.config?.richMode !== false &&
    state.data.defaults.style !== 'text' &&
    sock.sendButtons &&
    buttons.length
  ) {
    try {
      const r = await sock.sendButtons(
        from,
        {
          text: body,
          footer: 'Abdul MD   •   8.0',
          buttons,
          contextInfo: { mentionedJid: mentions },
          ...(image ? { image } : {}),
        },
        { quoted: msg },
      )
      if (r !== false) return r
    } catch {}
  }
  if (image)
    try {
      return await sock.sendMessage(from, { image, caption: text, mentions }, { quoted: msg })
    } catch {}
  return sock.sendMessage(from, { text, mentions }, { quoted: msg })
}
async function render(ctx, id, opts) {
  if (ctx.textOnly || (state.data.defaults.style === 'text' && !ctx.preview)) return
  const photo = id ? await avatar(ctx.sock, id.replace(/:\d+@/, '@')) : null
  return require('../kit')
    .queue(() => (opts.painter || draw)({ ...opts, photo }))
    .catch(() => undefined)
}
async function greet(
  sock,
  from,
  id,
  meta,
  kind,
  name,
  preview = false,
  prefix = require('../../config').prefix,
) {
  const s = state.group(from),
    ctx = { sock, from, prefix, lang: s.lang || state.data.defaults.lang || 'roman', preview }
  const now = new Date(),
    z = { timeZone: 'Asia/Karachi' }
  const phone = id.split('@')[0].split(':')[0],
    person = meta.participants?.find((p) => p.id === id || p.phoneNumber === id)
  const values = {
    name: name || person?.notify || person?.name || phone,
    number: phone,
    mention: '@' + phone,
    group: meta.subject || from,
    members: meta.participants?.length ?? meta.size ?? '—',
    date: now.toLocaleDateString('en-GB', z),
    time: now.toLocaleTimeString('en-GB', z),
  }
  const template = s[kind + 'Text'] || state.data.defaults[kind + 'Text'] || t(ctx, kind)
  const line = String(template).replace(
    /\{(name|number|group|members|date|time|mention|user|count)\}|@(user|group)\b/g,
    (_, k, a) =>
      values[
        k === 'user' ? 'mention' : k === 'count' ? 'members' : k || (a === 'user' ? 'mention' : 'group')
      ],
  )
  const detail = values.members + ' ' + t(ctx, 'members') + '   •   ' + values.date + '   ' + values.time
  const image = await render(ctx, id, {
    theme: number(s[kind + 'Style']) || number(state.data.defaults.theme) || 1,
    title: values.name,
    subtitle: values.group,
    detail,
    message: line,
    bg: from + kind,
  })
  return send(
    ctx,
    [line, values.name + '  ·  ' + values.group, detail].join('\n'),
    [
      [t(ctx, 'rules'), 'rules'],
      ['Menu', 'menu'],
    ],
    [],
    image,
    [id],
  )
}
module.exports = { bgFile, clip, themes, number, background, draw, render, send, greet }
