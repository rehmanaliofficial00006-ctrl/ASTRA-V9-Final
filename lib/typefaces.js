'use strict'
// tabdeel karein Letter/number ASCII ke blok Unicode (pengecualian = Letter jo ke paas hai code Separate)
const range = (text, upper, lower, digit, ex = {}) =>
  [...text]
    .map((ch) => {
      if (ex[ch]) return ex[ch]
      const c = ch.codePointAt(0)
      if (c >= 65 && c <= 90 && upper) return String.fromCodePoint(upper + c - 65)
      if (c >= 97 && c <= 122 && lower) return String.fromCodePoint(lower + c - 97)
      if (c >= 48 && c <= 57 && digit) return String.fromCodePoint(digit + c - 48)
      return ch
    })
    .join('')
const table = (text, map) => [...text].map((c) => map[c] ?? map[c.toLowerCase()] ?? c).join('')
const { SC } = require('./fonts')
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
const glyphs = (t) => Array.from(segmenter.segment(t), (item) => item.segment)
const combine = (mark) => (t) =>
  glyphs(t)
    .map((c) => (/^[a-z0-9]$/i.test(c) ? c + mark : c))
    .join('')
const fromStr = (a, b) => Object.fromEntries([...a].map((c, i) => [c, [...b][i]]))

const SCRIPT_UP = { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ' }
const SCRIPT_LO = { e: 'ℯ', g: 'ℊ', o: 'ℴ' }
const FRAK_UP = { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' }
const DS_UP = { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }

const SUP = {
  ...fromStr('abcdefghijklmnoprstuvwxyz', 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖʳˢᵗᵘᵛʷˣʸᶻ'),
  ...fromStr('0123456789+-=()', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾'),
}
const SUB = {
  ...fromStr('aehijklmnoprstuvx', 'ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ'),
  ...fromStr('0123456789+-=()', '₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎'),
}
const FLIP = {
  ...fromStr('abcdefghijklmnopqrstuvwxyz', 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz'),
  ...fromStr('ABCDEFGHIJKLMNOPQRSTUVWXYZ', '∀ᗺƆᗡƎℲ⅁HIſ⋊˥WNOԀΌᴚS⊥∩ΛMX⅄Z'),
  ...fromStr('0123456789', '0ƖᄅƐㄣϛ9ㄥ86'),
  ...fromStr('.,?!()[]{}<>_&', "˙'¿¡)(][}{><‾⅋"),
}
const LEET = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7', b: '8', g: '9', z: '2' }

const ZALGO_UP = [
  '\u030d',
  '\u030e',
  '\u0304',
  '\u0305',
  '\u033f',
  '\u0311',
  '\u0306',
  '\u0310',
  '\u0352',
  '\u0357',
  '\u0351',
  '\u0307',
  '\u0308',
  '\u030a',
  '\u0342',
  '\u0343',
  '\u0344',
  '\u034a',
  '\u034b',
  '\u034c',
  '\u0303',
  '\u0302',
  '\u030c',
  '\u0350',
  '\u0300',
  '\u0301',
  '\u030b',
  '\u030f',
  '\u0312',
  '\u0313',
  '\u0314',
  '\u033d',
  '\u0309',
  '\u0363',
]
const ZALGO_DN = [
  '\u0316',
  '\u0317',
  '\u0318',
  '\u0319',
  '\u031c',
  '\u031d',
  '\u031e',
  '\u031f',
  '\u0320',
  '\u0324',
  '\u0325',
  '\u0326',
  '\u0329',
  '\u032a',
  '\u032b',
  '\u032c',
  '\u032d',
  '\u032e',
  '\u032f',
  '\u0330',
  '\u0331',
  '\u0332',
  '\u0333',
  '\u0339',
  '\u033a',
  '\u033b',
  '\u033c',
  '\u0345',
  '\u0347',
  '\u0348',
  '\u0349',
  '\u034d',
  '\u034e',
  '\u0353',
  '\u0354',
  '\u0355',
  '\u0356',
  '\u0359',
  '\u035a',
  '\u0323',
]
const rnd = (a) => a[Math.floor(Math.random() * a.length)]
const zalgo = (t) =>
  glyphs(t)
    .map((c) =>
      !/^[a-z0-9]$/i.test(c) ? c : c + rnd(ZALGO_UP) + rnd(ZALGO_UP) + rnd(ZALGO_DN) + rnd(ZALGO_DN),
    )
    .join('')

const alay = (t) => {
  let i = 0
  return [...t]
    .map((c) => {
      if (!/[a-z]/i.test(c)) return c
      const up = i++ % 2 === 0
      const l = c.toLowerCase()
      return !up && 'aeio'.includes(l) ? LEET[l] : up ? c.toUpperCase() : l
    })
    .join('')
}

const alien = fromStr('abcdefghijklmnopqrstuvwxyz', 'ᗩᗷᑢᕲᘿᖴᘜᕼᓰᒚᛕᒪᘻᘉᓍᕵᕴᖇᔕᖶᑘᐺᘺ᙭ᖻᗱ')
const STYLES = {
  bold: ['Bold', (t) => range(t, 0x1d400, 0x1d41a, 0x1d7ce)],
  italic: ['Italic', (t) => range(t, 0x1d434, 0x1d44e, 0, { h: 'ℎ' })],
  bolditalic: ['Bold Italic', (t) => range(t, 0x1d468, 0x1d482, 0x1d7ce)],
  sansbold: ['Sans Bold', (t) => range(t, 0x1d5d4, 0x1d5ee, 0x1d7ec)],
  mono: ['Monospace', (t) => range(t, 0x1d670, 0x1d68a, 0x1d7f6)],
  bubble: [
    'Bubbles',
    (t) =>
      range(t, 0x24b6, 0x24d0, 0, { 0: '⓪' }).replace(/[1-9]/g, (d) =>
        String.fromCodePoint(0x245f + Number(d)),
      ),
  ],
  smallcaps: ['Small Caps', (t) => t.replace(/[a-z]/gi, (c) => SC[c.toLowerCase()])],
  alien: ['Future Alien', (t) => table(t, alien)],
  script: ['Script', (t) => range(t, 0x1d49c, 0x1d4b6, 0, { ...SCRIPT_UP, ...SCRIPT_LO })],
  boldscript: ['Bold Script', (t) => range(t, 0x1d4d0, 0x1d4ea, 0x1d7ce)],
  fraktur: ['Fraktur', (t) => range(t, 0x1d504, 0x1d51e, 0, FRAK_UP)],
  boldfraktur: ['Bold Fraktur', (t) => range(t, 0x1d56c, 0x1d586, 0x1d7ce)],
  doublestruck: ['Double-Struck', (t) => range(t, 0x1d538, 0x1d552, 0x1d7d8, DS_UP)],
  sans: ['Sans', (t) => range(t, 0x1d5a0, 0x1d5ba, 0x1d7e2)],
  sansitalic: ['Sans Italic', (t) => range(t, 0x1d608, 0x1d622, 0x1d7e2)],
  sansbolditalic: ['Sans Bold Italic', (t) => range(t, 0x1d63c, 0x1d656, 0x1d7ec)],
  squared: [
    'Squares',
    (t) =>
      range(
        t.replace(/[a-z]/g, (c) => c.toUpperCase()),
        0x1f130,
        0,
        0,
      ),
  ],
  negsquared: [
    'Dark Squares',
    (t) =>
      range(
        t.replace(/[a-z]/g, (c) => c.toUpperCase()),
        0x1f170,
        0,
        0,
      ),
  ],
  negcircled: [
    'Dark Circles',
    (t) =>
      range(
        t.replace(/[a-z]/g, (c) => c.toUpperCase()),
        0x1f150,
        0,
        0,
      ),
  ],
  bracketed: [
    'Parentheses',
    (t) =>
      range(
        t.replace(/[A-Z]/g, (c) => c.toLowerCase()),
        0,
        0x249c,
        0,
      ).replace(/[1-9]/g, (d) => String.fromCodePoint(0x2474 + Number(d) - 1)),
  ],
  fullwidth: [
    'Fullwidth',
    (t) =>
      [...t]
        .map((c) =>
          c === ' ' ? '\u3000' : c >= '!' && c <= '~' ? String.fromCodePoint(c.codePointAt(0) + 0xfee0) : c,
        )
        .join(''),
  ],
  superscript: ['Superscript', (t) => table(t, SUP)],
  subscript: ['Subscript', (t) => table(t, SUB)],
  upsidedown: ['Upside Down', (t) => glyphs(table(t, FLIP)).reverse().join('')],
  coret: ['Strike Through', combine('\u0336')],
  garisbawah: ['Underline', combine('\u0332')],
  garisganda: ['Double Underline', combine('\u0333')],
  coretmiring: ['Slash Through', combine('\u0338')],
  garisatas: ['Overline', combine('\u0305')],
  spasi: ['Spaced', (t) => glyphs(t).join(' ')],
  titiktitik: ['Dotted', (t) => glyphs(t).join('·')],
  zalgo: ['Zalgo', zalgo],
  leet: ['Leet 1337', (t) => table(t, LEET)],
  alay: ['Alay', alay],
}

// Use grapheme clusters for decorations so flags, skin tones and joined emoji stay intact.
const signatures = {
  pearl: ['Pearl', '✧  ', 'boldscript', '  ✧'],
  lunar: ['Lunar', '☾  ', 'italic', '  ⋆'],
  crest: ['Crest', '♛  ', 'boldfraktur', '  ♛'],
  prism: ['Prism', '◇  ', 'doublestruck', '  ◇'],
  orbit: ['Orbit', '◌  ', 'mono', '  ◌'],
  meadow: ['Meadow', '❀  ', 'script', '  ❀'],
}
for (const [id, [name, left, style, right]] of Object.entries(signatures)) {
  STYLES[id] = [name, (t) => left + STYLES[style][1](t) + right]
}

const keys = [
  ...Object.keys(signatures),
  ...Object.keys(STYLES).filter((k) => !Object.hasOwn(signatures, k)),
]
const tidy = (name) =>
  String(name)
    .toLowerCase()
    .replace(/[\s_-]+/g, '')
const lookup = new Map(
  Object.entries({
    cursive: 'boldscript',
    oldenglish: 'fraktur',
    boldsans: 'sansbold',
    wide: 'fullwidth',
    tiny: 'smallcaps',
    circled: 'bubble',
    strike: 'coret',
    slash: 'coretmiring',
    double: 'doublestruck',
  }),
)
keys.forEach((id, i) => {
  for (const label of [id, STYLES[id][0], String(i + 1), String(i + 1).padStart(2, '0')])
    lookup.set(tidy(label), id)
})
function find(name) {
  return lookup.get(tidy(name))
}
function format(style, text) {
  const id = find(style)
  if (!id) throw new RangeError('Unknown style')
  return STYLES[id][1](text)
}
module.exports = { STYLES, keys, find, format, glyphs }
