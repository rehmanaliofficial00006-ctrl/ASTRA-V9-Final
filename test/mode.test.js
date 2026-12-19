'use strict'

const assert = require('assert')
const fs = require('fs')
const os = require('os')
const path = require('path')

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'abdulmd-mode-test-'))
process.env.DATA_DIR = tmpDir
process.env.OWNER_NUMBER = '923001112223'

const modeManager = require('../lib/mode.js')
const modePlugin = require('../plugins/owner/mode.js')
const kernelHook = require('../plugins/system/kernel-hook.js')

const OWNER_JID = '923001112223@s.whatsapp.net'
const OTHER_JID = '923998887776@s.whatsapp.net'

async function invokeMode(args, { isOwner = true, sender = OWNER_JID } = {}) {
  const replies = []
  await modePlugin.run({
    sender,
    isOwner,
    prefix: '.',
    args,
    text: args.join(' '),
    settings: { mode: modeManager.getMode() },
    reply: (t) => { replies.push(String(t)) }
  })
  return replies.join('\n')
}

async function run() {
  modeManager.resetCacheForTests()

  // 1. Exactly three valid modes: PUBLIC, PRIVATE, GROUP
  assert.deepStrictEqual(modeManager.VALID_MODES, ['public', 'private', 'group'])
  assert.strictEqual(modeManager.getMode(), 'public')

  // 2. Public mode in private chats and groups
  assert.strictEqual(modeManager.shouldProcess({ isGroup: false, isOwner: true }).allowed, true)
  assert.strictEqual(modeManager.shouldProcess({ isGroup: false, isOwner: false }).allowed, true)
  assert.strictEqual(modeManager.shouldProcess({ isGroup: true, isOwner: true }).allowed, true)
  assert.strictEqual(modeManager.shouldProcess({ isGroup: true, isOwner: false }).allowed, true)

  // 3. Switch to PRIVATE mode via .mode private
  const privMsg = await invokeMode(['private'], { isOwner: true, sender: OWNER_JID })
  assert.ok(privMsg.includes('Abdul MD') && privMsg.includes('PRIVATE'), 'Confirmation must show Abdul MD & PRIVATE')
  assert.strictEqual(modeManager.getMode(), 'private')
  assert.strictEqual(modeManager.shouldProcess({ isGroup: false, isOwner: true }).allowed, true)
  assert.strictEqual(modeManager.shouldProcess({ isGroup: true, isOwner: true }).allowed, true)
  assert.strictEqual(modeManager.shouldProcess({ isGroup: false, isOwner: false }).allowed, false)
  assert.strictEqual(modeManager.shouldProcess({ isGroup: true, isOwner: false }).allowed, false)

  // 4. Switch to GROUP mode via .mode group (works in private chats, completely ignores all group messages & commands)
  const grpMsg = await invokeMode(['group'], { isOwner: true, sender: OWNER_JID })
  assert.ok(grpMsg.includes('Abdul MD') && grpMsg.includes('GROUP'), 'Confirmation must show Abdul MD & GROUP')
  assert.strictEqual(modeManager.getMode(), 'group')
  assert.strictEqual(modeManager.shouldProcess({ isGroup: false, isOwner: true }).allowed, true)
  assert.strictEqual(modeManager.shouldProcess({ isGroup: false, isOwner: false }).allowed, true)
  assert.strictEqual(modeManager.shouldProcess({ isGroup: true, isOwner: true }).allowed, false)
  assert.strictEqual(modeManager.shouldProcess({ isGroup: true, isOwner: false }).allowed, false)

  // 5. Status display (.mode)
  const statusMsg = await invokeMode([], { isOwner: true, sender: OWNER_JID })
  assert.ok(statusMsg.includes('ABDUL MD') && statusMsg.includes('GROUP'))
  assert.ok(statusMsg.includes('.mode public') && statusMsg.includes('.mode private') && statusMsg.includes('.mode group'))

  // 6. Unauthorized mode-change attempts (non-owner & spoofed isOwner flag)
  const denied1 = await invokeMode(['public'], { isOwner: false, sender: OTHER_JID })
  assert.ok(/owner/i.test(denied1))
  assert.strictEqual(modeManager.getMode(), 'group', 'Non-owner must not change mode')

  // Spoofed ctx.isOwner = true with untrusted sender must be rejected by verifyTrustedOwner
  const deniedSpoof = await invokeMode(['public'], { isOwner: true, sender: OTHER_JID })
  assert.ok(/owner/i.test(deniedSpoof))
  assert.strictEqual(modeManager.getMode(), 'group', 'Spoofed sender must not change mode')

  // Reject invalid mode names (including legacy 'self')
  const invalidMsg = await invokeMode(['self'], { isOwner: true, sender: OWNER_JID })
  assert.ok(invalidMsg.includes('Invalid Mode'))
  assert.strictEqual(modeManager.getMode(), 'group')

  // 7. Mode persistence across bot restart
  modeManager.resetCacheForTests()
  assert.strictEqual(modeManager.getMode(), 'group', 'Mode must persist in settings.json across restarts')

  // Legacy 'self' in settings.json migrates cleanly to 'private'
  fs.writeFileSync(path.join(tmpDir, 'settings.json'), JSON.stringify({ mode: 'self' }))
  modeManager.resetCacheForTests()
  assert.strictEqual(modeManager.getMode(), 'private')

  // 8. Kernel passive hook respects modeManager
  modeManager.setMode('group')
  const hookBlocked = await kernelHook.passive({
    msg: { key: { fromMe: false }, message: { conversation: 'hello' } },
    body: 'hello',
    prefix: '.',
    isOwner: false,
    isGroup: true,
    from: '120363000000000000@g.us'
  })
  assert.strictEqual(hookBlocked, false)

  // 9. Verify no old conflicting mode plugins remain
  const ownerDir = path.join(__dirname, '..', 'plugins', 'owner')
  for (const oldFile of ['d-public.js', 'd-self.js', 'botmode.js', 'chatmode.js', 'onlygc.js', 'onlypc.js']) {
    assert.strictEqual(fs.existsSync(path.join(ownerDir, oldFile)), false, `Old mode plugin still exists: ${oldFile}`)
  }
  assert.deepStrictEqual(modePlugin.command, ['mode'])

  // 10. Regression: existing command execution (e.g. plugins/owner/donateadmin.js) still works in public mode
  modeManager.setMode('public')
  const donateAdmin = require('../plugins/owner/donateadmin.js')
  let out = ''
  await donateAdmin.run({ sender: OTHER_JID, isOwner: false, isSudo: false, text: 'list', reply: (t) => { out = t } })
  assert.strictEqual(out, 'Admins only.')

  console.log('PASS: test/mode.test.js (PUBLIC/PRIVATE/GROUP modes, owner validation, persistence, no legacy conflicts, regression)')
}

run()
  .catch((err) => {
    console.error('FAIL: test/mode.test.js ->', err)
    process.exitCode = 1
  })
  .finally(() => {
    try { fs.rmSync(tmpDir, { recursive: true, force: true }) } catch {}
  })
