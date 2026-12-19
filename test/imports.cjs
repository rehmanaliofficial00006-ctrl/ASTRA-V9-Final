'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'abdul-imports-'))
const cwd = process.cwd()
process.chdir(temp)
Object.assign(process.env, { DATA_DIR: temp, OWNER_NUMBER: '923000000000', YTDLP_AUTO_INSTALL: '0' })
require('node:net').Socket.prototype.connect = function () { throw new Error('Offline test') }

async function checkImports() {
  const { Client } = await import('@gradio/client')
  assert.equal(typeof Client.connect, 'function')
  assert.equal(typeof (await import('protobufjs/minimal.js')).default.Reader.create, 'function')
  const tools = new (require('abot-scraper').Tools)()
  for (const name of ['reminiV1','reminiV2']) assert.equal(typeof tools[name], 'function')
  assert.equal(typeof (await import('@roamhq/wrtc')).default.RTCPeerConnection, 'function')
  assert.equal(typeof (await import('puppeteer-core')).default.launch, 'function')
  assert.equal(typeof (await import('@sparticuz/chromium')).default.executablePath, 'function')
  assert.equal(typeof (await import('../lib/browser.mjs')).renderStory, 'function')
  for (const handler of [require('../lib/ext/src/handler'), require('../lib/ext/src/handler.e7'),
    await import('../lib/elysia/src/handler.js')]) {
    assert.equal(typeof handler.messageHandler, 'function')
    assert.equal(typeof handler.messageUpdateHandler, 'function')
  }
  for (const connection of [require('../lib/ext/src/connection'), require('../lib/ext/src/connection.e7')]) {
    assert.equal(typeof connection.getSocket, 'function')
  }
  assert.equal(typeof require('../lib/ext/src/lib/haimiya-sholat-scheduler').initSholatScheduler, 'function')
  assert.equal(typeof (await import('../lib/elysia/plugins/premium/amprem.js')).replyHandler, 'function')
  assert.equal(typeof (await import('../lib/elysia/src/lib/core/audio-sticker-proto.js')).patchAudioStickerProto, 'function')
  assert.equal(typeof require('../lib/elysia/src/lib/features/auralys-poster.cjs').makePoster, 'function')
  assert.equal(typeof require('../lib/ext/src/scraper/remini2').remini2, 'function')
  console.log('PASS dependency exports, legacy handlers and connection modules')
}

async function checkHooks() {
  const hooks = require('../lib/adapter/message-hooks')
  const chat = '12036300000000@g.us', sender = '923001111111@s.whatsapp.net'
  const sent = []
  const sock = { sendMessage: async (jid, content) => sent.push([jid, content]) }
  const m = { chat, sender, isGroup: true, isBotAdmin: true, prefix: '.', body: 'test',
    message: {conversation: 'test'}, key: {remoteJid: chat, participant: sender, id:'msg1'} }
  const { handler } = await import('../lib/kernel/handler.js')
  await assert.rejects(handler(sock, m), /router is not running/)
  let received
  global.__hmHandleUpsert = async (source, event) => { received = [source, event] }
  await handler(sock, m)
  assert.deepEqual(received, [sock, {type:'notify', messages:[m]}])
  delete global.__hmHandleUpsert
  hooks.incrementChatCount(chat, sender)
  assert.equal(require('../lib/activity').total(chat), 1)
  require('../lib/groups').setGroup(chat, {antibotAdmin:true})
  assert.equal(hooks.detectBot(m), false)
  assert.equal(hooks.detectBot({...m, isBotAdmin:false}), true)
  require('../lib/guard').setAfk(sender, 'away')
  await hooks.checkAfk(m, sock)
  assert.match(sent.pop()[1].text, /AFK/)
  const spam = require('../lib/antispam')
  assert.equal(hooks.checkSpam(m), false)
  spam.setEnabled(chat, true)
  assert.equal(hooks.checkSpam({...m, isOwner:true}), false)
  for (let i=1; i<=spam.LIMIT; i++) {
    m.key = {...m.key, id:'m'+i}
    assert.equal(hooks.checkSpam(m), i === spam.LIMIT)
  }
  await hooks.handleSpamAction(m, sock)
  await hooks.handleSpamAction(m, sock)
  assert.equal(sent.filter(([,v]) => v.delete).length, spam.LIMIT)
  assert.equal(sent.filter(([,v]) => v.mentions).length, 1)
  assert.equal(await hooks.family100AnswerHandler(m, sock), false)
  const quiz = require('../lib/adapter/quiz')
  quiz.games.set(chat, {title:'Family 100', question:'Sample', prize:100, family:{all:['test'],found:new Set()}})
  assert.equal(await hooks.family100AnswerHandler(m, sock), true)
  assert.equal(quiz.games.has(chat), false)
  const call = await import('../lib/elysia/plugins/owner/callmp3.js')
  const reply = text => text
  assert.match(await call.handler({...m,reply,isOwner:false}, {sock}), /owner/i)
  assert.match(await call.handler({...m,reply,isOwner:true}, {sock,text:''}), /Format/)
  console.log('PASS socket routing, activity, AFK, group controls, Family 100, call permissions and usage')
}

function checkDatabase() {
  const { openStore } = require('../lib/ext/src/lib/haimiya-sqlite-store')
  const file = path.join(temp, 'fixture.db')
  const db = openStore(file)
  assert.deepEqual(db.load('users',{}), {})
  db.save('users',{a:1,b:2})
  db.save('log', ['one','two'])
  db.setMeta('version', '8')
  db.sql.exec("CREATE TRIGGER fail_insert BEFORE INSERT ON kv WHEN NEW.key='bad' BEGIN SELECT RAISE(ABORT, 'fixture'); END")
  assert.throws(() => db.save('users',{a:3,bad:4}), /fixture/)
  assert.deepEqual(db.load('users',{}), {a:1,b:2})
  assert.deepEqual(db.save('users',{a:2}), {upserts:1,deletes:1})
  db.close()
  const reopened = openStore(file)
  assert.deepEqual(reopened.load('users',{}), {a:2})
  assert.deepEqual(reopened.load('log',[]), ['one','two'])
  assert.equal(reopened.getMeta('version'), '8')
  reopened.close()
  console.log('PASS SQLite rollback, deletes, arrays, metadata and reopen')
}
function finish(code) {
  process.once('exit', () => {
    process.chdir(cwd)
    fs.rmSync(temp, {recursive:true, force:true, maxRetries:3})
  })
  process.exit(code)
}
checkImports().then(checkDatabase).then(checkHooks).then(() => finish(0), err => { console.error(err); finish(1) })
