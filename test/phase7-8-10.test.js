// Tests for Phases 7, 8, and 10
'use strict'

const assert = require('assert')
const fs = require('fs')
const os = require('os')
const path = require('path')

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'abdulmd-p7810-test-'))
process.env.OWNER_NUMBER = '923000000000'
process.env.DATA_DIR = tmpDir

const cmdstats = require('../lib/cmdstats.js')
const didyoumean = require('../lib/didyoumean.js')
const ratelimit = require('../lib/ratelimit.js')
const i18n = require('../lib/i18n.js')
const channelctx = require('../lib/channelctx.js')
const modernmenu = require('../lib/modernmenu.js')
const hm = require('../lib/haimiyamenu.js')

async function run() {
  // === PHASE 7 ===
  // 1. Command health auto-disable after 10 failures in 1 hour + re-enable
  cmdstats.hit('broken_cmd', '923001234567@s.whatsapp.net')
  for (let i = 0; i < 9; i++) {
    const res = cmdstats.recordFailure('broken_cmd', `err-${i}`)
    assert.strictEqual(res.autoDisabled, false)
  }
  const res10 = cmdstats.recordFailure('broken_cmd', 'err-10')
  assert.strictEqual(res10.autoDisabled, true)
  assert.strictEqual(cmdstats.isAutoDisabled('broken_cmd'), true)
  assert.strictEqual(cmdstats.enableCommand('broken_cmd'), true)
  assert.strictEqual(cmdstats.isAutoDisabled('broken_cmd'), false)

  // 2. Did you mean
  const suggestions = didyoumean.suggest('menyu', ['menu', 'ping', 'alive', 'allmenu'])
  assert.ok(suggestions.includes('menu'), 'didyoumean should suggest menu for menyu')
  assert.ok(suggestions.length <= 3)

  // 3. Rate limiter
  const testSender = '923009998877@s.whatsapp.net'
  for (let i = 0; i < ratelimit.USER_POINTS; i++) {
    const r = await ratelimit.check(testSender, testSender, false)
    assert.strictEqual(r.allowed, true)
  }
  const blocked1 = await ratelimit.check(testSender, testSender, false)
  assert.strictEqual(blocked1.allowed, false)
  assert.strictEqual(blocked1.notify, true)
  const blocked2 = await ratelimit.check(testSender, testSender, false)
  assert.strictEqual(blocked2.allowed, false)
  assert.strictEqual(blocked2.notify, false)
  const ownerOk = await ratelimit.check(testSender, testSender, true)
  assert.strictEqual(ownerOk.allowed, true)

  // 4. Language switch
  i18n.setUserLang(testSender, 'en')
  assert.strictEqual(i18n.getUserLang(testSender), 'en')
  i18n.setUserLang(testSender, 'ur')
  assert.strictEqual(i18n.getUserLang(testSender), 'ur')

  // === PHASE 8 ===
  assert.strictEqual(channelctx.validateChannel({ name: '', link: 'https://whatsapp.com/channel/abcdefgh', jid: '120363000000000001@newsletter' }).ok, false)
  assert.strictEqual(channelctx.validateChannel({ name: 'Test', link: 'https://evil.com/x', jid: '120363000000000001@newsletter' }).ok, false)
  assert.strictEqual(channelctx.validateChannel({ name: 'Test', link: 'https://whatsapp.com/channel/abcdefgh', jid: '12345@s.whatsapp.net' }).ok, false)

  const added = channelctx.addChannel({
    name: 'Abdul MD Official',
    link: 'https://whatsapp.com/channel/0029VaTestChannel123',
    jid: '120363424132521336@newsletter'
  })
  assert.strictEqual(added.ok, true)
  channelctx.setDefaultChannel(added.channel.id)
  channelctx.setToggles({ showMenuButton: true, showForwardLabel: true, forwardScope: 'menu' })

  const ctxMenuOn = channelctx.channelContext({ mentionedJid: [] }, { isMenu: true })
  assert.strictEqual(ctxMenuOn.isForwarded, true)
  assert.strictEqual(ctxMenuOn.forwardingScore, 1)
  assert.strictEqual(ctxMenuOn.forwardedNewsletterMessageInfo.newsletterJid, '120363424132521336@newsletter')

  const ctxReplyWhenMenuOnly = channelctx.channelContext({ mentionedJid: [] }, { isMenu: false })
  assert.strictEqual(ctxReplyWhenMenuOnly.isForwarded, undefined)

  channelctx.setToggles({ showForwardLabel: false })
  const ctxOff = channelctx.channelContext({ mentionedJid: [] }, { isMenu: true })
  assert.strictEqual(ctxOff.isForwarded, undefined)

  // Main menu is always delivered directly, even with channel buttons enabled.
  const aiCmds = ['zebra', 'abdul', 'bard', 'abdulai', 'blackbox']
  const rendered = hm.section('ai', [...aiCmds, 'Abdul'], '.')
  assert.strictEqual(rendered.split('\n')[0], '🤖 *AI COMMANDS* (5)')
  for (const text of [rendered, hm.sectionClassic('ai', aiCmds, '.')]) {
    const lines = text.split('\n').slice(1)
    assert.ok(lines.every(line => line.length <= 34))
    assert.deepStrictEqual(lines.flatMap(line => line.split(' | ')), aiCmds.slice().sort().map(n => '.' + n))
  }
  const many = Array.from({ length: 320 }, (_, i) => 'cmd_' + String(i).padStart(3, '0'))
  const section = require('../lib/menutree').formatSection('tools', many, '.')
  const parts = modernmenu.pack('', [section], 512)
  assert.ok(parts.length > 1)
  assert.ok(parts.every(part => part.length <= 512 && part.startsWith(section.title + ' ') && part.includes('\n.cmd_')))
  assert.deepStrictEqual(parts.flatMap(p => p.split('\n').slice(1).flatMap(r => r.split(' | '))), many.map(n => '.' + n))
  assert.strictEqual(modernmenu.pack('', [section]).length, 1)

  console.log('✅ test/phase7-8-10.test.js PASSED')
}

run().finally(() => {
  try { fs.rmSync(tmpDir, { recursive: true, force: true }) } catch {}
})
