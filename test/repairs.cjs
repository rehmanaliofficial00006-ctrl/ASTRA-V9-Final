'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'abdul-check-'))
process.env.DATA_DIR = tmp
process.env.OWNER_NUMBER = '923000000000'
process.env.YTDLP_AUTO_INSTALL = '0'
require('node:net').Socket.prototype.connect = function () {
  throw Error('Offline test')
}
async function main() {
  const { keys, format, find } = require('../lib/typefaces')
  const sample = 'Abdul MD 08'
  assert.equal(keys.length, 40)
  assert.equal(new Set(keys.map((k) => format(k, sample))).size, keys.length)
  for (const [i, k] of keys.entries()) {
    assert.equal(find(String(i + 1).padStart(2, '0')), k)
    const result = format(k, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 👩🏽‍💻 🇵🇰')
    assert.ok(result.includes('👩🏽‍💻') && result.includes('🇵🇰'), k)
    assert.ok(!/\p{Cn}/u.test(result), k)
  }
  assert.equal(format('double', 'CHNPQRZ'), 'ℂℍℕℙℚℝℤ')
  assert.equal(format('italic', 'h'), 'ℎ')
  assert.equal(format('Pearl', 'عبدالرحمن'), '✧  عبدالرحمن  ✧')
  const font = require('../plugins/tools/fancy')
  const reply = (t) => t
  for (const name of font.command) {
    const result = await font.run({ command: name, text: sample, prefix: '!', reply })
    assert.ok(result?.length, name)
    assert.doesNotMatch(result, /undefined|NaN|\uFFFD/)
  }
  assert.equal(await font.run({ command: 'font', text: '01 | A | B', reply }), '✧  𝓐 | 𝓑  ✧')
  assert.equal(
    await font.run({
      command: 'fontbold',
      body: '.fontbold',
      msg: { message: { extendedTextMessage: { contextInfo: { quotedMessage: { conversation: 'Ab' } } } } },
      reply,
    }),
    '𝐀𝐛',
  )
  const locale = require('../lib/v8/locale'),
    i18n = require('../lib/i18n')
  global.lang = 'en'
  await locale.run({ sender: 'x', verbatim: true }, async () => {
    assert.equal(i18n.enabledFor('x'), false)
    assert.equal(locale.local('berhasil disimpan'), 'berhasil disimpan')
  })
  const family = require('../lib/merged-dispatch').createFamilyRunner('aifilter')
  const ctx = { reply, command: 'aifilter', prefix: '!', sender: 'x', lang: 'en' }
  assert.match(await family({ ...ctx, text: 'list' }), /!aifilter/)
  assert.match(await family({ ...ctx, text: 'constructor' }), /Unknown option/)
  assert.match(await family({ ...ctx, text: 'anime' }), /premium/i)
  assert.match(await family({ ...ctx, command: 'toanime' }), /premium/i)
  const db = require('../lib/adapter/dbshim')
  const one = db.ensure()
  one.data.sticker.test = { text: 'ok' }
  global.db = {}
  assert.equal(db.ensure(), one)
  await one.write()
  assert.equal(
    JSON.parse(fs.readFileSync(path.join(tmp, 'database', 'haimiya2', 'db.json'))).sticker.test.text,
    'ok',
  )
  const { ffmpeg } = require('../lib/ext/lib/converter')
  const match = () => fs.readdirSync(os.tmpdir()).filter((n) => n.startsWith('abdul-ffm-'))
  const previous = new Set(match())
  await assert.rejects(ffmpeg(Buffer.from('invalid input'), [], 'wav', 'mp3'))
  assert.deepEqual(
    match().filter((n) => !previous.has(n)),
    [],
  )
  console.log(
    'PASS 40 styles, alias output, quoted text, localization, merged permissions, persistence and media cleanup',
  )
}
main().then(
  () => finish(0),
  (e) => {
    console.error(e)
    finish(1)
  },
)
function finish(code) {
  process.once('exit', () => fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 3 }))
  process.exit(code)
}
