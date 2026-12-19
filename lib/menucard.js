'use strict'

// Menu banner renderer. Draws a clean 1080x540 card: bot name, three stat boxes,
// the user's name/status and a round avatar (profile photo, else the ASTRA logo).
// It is used only for the menu image; welcome / goodbye cards keep lib/v8/cards.js.

const fs = require('node:fs')
const path = require('node:path')

const W = 1080
const H = 540
const FONT_FILES = [
  ['Outfit', '../assets/fonts/Outfit-Bold.ttf'],
  ['Inter', './ext/font/Inter-SemiBold.otf'],
  ['InterBold', './ext/font/Inter-Bold.otf'],
]
const LOGO = path.resolve(__dirname, '../assets/astra-512.png')
let fontsReady = false

function loadFonts(GlobalFonts) {
  if (fontsReady) return
  for (const [family, file] of FONT_FILES) {
    const f = path.resolve(__dirname, file)
    if (fs.existsSync(f)) {
      try { GlobalFonts.registerFromPath(f, family) } catch {}
    }
  }
  fontsReady = true
}

function hexToRgb(hex) {
  const h = String(hex).replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const rgba = (hex, a) => {
  const [r, g, b] = hexToRgb(hex)
  return `rgba(${r},${g},${b},${a})`
}

// Shrinks the font until the text fits, then trims with an ellipsis as a last resort.
function fit(g, text, family, size, maxWidth, min = 0.6) {
  const s = String(text ?? '').replace(/[\r\n\t]+/g, ' ').trim()
  let px = size
  for (; px >= Math.floor(size * min); px--) {
    g.font = `${px}px ${family}, Inter, sans-serif`
    if (g.measureText(s).width <= maxWidth) return { text: s, px }
  }
  let out = Array.from(s)
  while (out.length > 1 && g.measureText(out.join('') + '…').width > maxWidth) out.pop()
  return { text: out.join('') + '…', px }
}

function box(g, x, y, w, h, r, fill, stroke, lineWidth = 1.5) {
  g.beginPath()
  g.roundRect(x, y, w, h, r)
  if (fill) { g.fillStyle = fill; g.fill() }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lineWidth; g.stroke() }
}

async function draw(opts) {
  const { createCanvas, loadImage, GlobalFonts } = require('@napi-rs/canvas')
  const themes = require('./v8/cards').themes
  loadFonts(GlobalFonts)

  const {
    theme = 1, title = 'ASTRA BOT', subtitle = 'COMMAND CENTER', detail = '',
    stats = [], hint = '', photo, backdrop, initials = 'AB',
  } = opts
  const t = themes[(Number(theme) || 1) - 1] || themes[0]
  const [, dark, light, accent] = t
  const light_ui = Number(theme) === 8
  const ink = light_ui ? '#111b30' : '#ffffff'
  const soft = light_ui ? 'rgba(17,27,48,0.62)' : 'rgba(255,255,255,0.68)'

  const cv = createCanvas(W, H)
  const g = cv.getContext('2d')

  // Background: diagonal gradient + one soft glow behind the avatar.
  const bg = g.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, dark)
  bg.addColorStop(1, light)
  g.fillStyle = bg
  g.fillRect(0, 0, W, H)

  if (backdrop) {
    try {
      g.globalAlpha = 0.22
      g.drawImage(await loadImage(backdrop), 0, 0, W, H)
      g.globalAlpha = 1
    } catch { g.globalAlpha = 1 }
  }

  const glow = g.createRadialGradient(862, 270, 10, 862, 270, 360)
  glow.addColorStop(0, rgba(accent, 0.30))
  glow.addColorStop(1, rgba(accent, 0))
  g.fillStyle = glow
  g.fillRect(0, 0, W, H)

  // Quiet dot grid.
  g.fillStyle = rgba(accent, 0.13)
  for (let x = 30; x < W; x += 36) for (let y = 30; y < H; y += 36) g.fillRect(x, y, 2, 2)

  // Frame.
  box(g, 22, 22, W - 44, H - 44, 28, null, rgba(accent, 0.55), 2.5)
  box(g, 34, 34, W - 68, H - 68, 20, null, rgba(accent, 0.18), 1.5)

  const left = 76
  const maxLeft = 570

  // Pill label.
  g.font = '600 20px Inter, sans-serif'
  const pill = subtitle.toUpperCase().split('').join(' ')
  const pillW = Math.min(maxLeft, g.measureText(pill).width + 44)
  box(g, left, 70, pillW, 42, 21, rgba(accent, 0.14), rgba(accent, 0.7), 1.5)
  g.fillStyle = accent
  g.textBaseline = 'middle'
  g.fillText(pill, left + 22, 92)

  // Bot name.
  g.textBaseline = 'alphabetic'
  const name = fit(g, String(title).toUpperCase(), 'Outfit', 96, maxLeft, 0.5)
  g.font = `${name.px}px Outfit, Inter, sans-serif`
  g.fillStyle = ink
  g.fillText(name.text, left, 208)

  g.fillStyle = accent
  g.beginPath()
  g.roundRect(left, 232, 90, 6, 3)
  g.fill()

  // Stat boxes.
  const list = stats.slice(0, 3)
  const gap = 18
  const bw = Math.floor((maxLeft - gap * (list.length - 1)) / Math.max(1, list.length))
  list.forEach(([value, label], i) => {
    const x = left + i * (bw + gap)
    box(g, x, 268, bw, 112, 18, light_ui ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.07)', rgba(accent, 0.35), 1.5)
    const v = fit(g, value, 'Outfit', 46, bw - 32, 0.5)
    g.font = `${v.px}px Outfit, Inter, sans-serif`
    g.fillStyle = accent
    g.fillText(v.text, x + 20, 328)
    g.font = '600 17px Inter, sans-serif'
    g.fillStyle = soft
    g.fillText(String(label).toUpperCase().split('').join(' '), x + 20, 360)
  })

  // User line and hint.
  const who = fit(g, detail, 'Inter', 28, maxLeft, 0.7)
  g.font = `600 ${who.px}px Inter, sans-serif`
  g.fillStyle = ink
  g.fillText(who.text, left, 436)
  if (hint) {
    const h = fit(g, hint, 'Inter', 21, maxLeft, 0.7)
    g.font = `600 ${h.px}px Inter, sans-serif`
    g.fillStyle = soft
    g.fillText(h.text, left, 474)
  }

  // Avatar: round, double ring.
  const cx = 862
  const cy = 270
  const R = 150
  g.beginPath()
  g.arc(cx, cy, R + 22, 0, Math.PI * 2)
  g.strokeStyle = rgba(accent, 0.35)
  g.lineWidth = 3
  g.stroke()
  g.save()
  g.beginPath()
  g.arc(cx, cy, R, 0, Math.PI * 2)
  g.clip()
  g.fillStyle = dark
  g.fillRect(cx - R, cy - R, R * 2, R * 2)
  let image
  try { if (photo) image = await loadImage(photo) } catch {}
  if (!image) { try { image = await loadImage(LOGO) } catch {} }
  if (image) {
    // Cover-fit so non-square profile photos are not squashed.
    const s = Math.max((R * 2) / image.width, (R * 2) / image.height)
    const dw = image.width * s
    const dh = image.height * s
    g.drawImage(image, cx - dw / 2, cy - dh / 2, dw, dh)
  } else {
    g.textAlign = 'center'
    g.font = '120px Outfit, sans-serif'
    g.fillStyle = accent
    g.fillText(initials, cx, cy + 42, R * 1.5)
    g.textAlign = 'left'
  }
  g.restore()
  g.beginPath()
  g.arc(cx, cy, R, 0, Math.PI * 2)
  g.strokeStyle = accent
  g.lineWidth = 6
  g.stroke()

  return cv.encode('jpeg', 90)
}

module.exports = { draw, W, H }
