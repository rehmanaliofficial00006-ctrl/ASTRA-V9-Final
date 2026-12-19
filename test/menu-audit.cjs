'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { parseCommand } = require('../lib/command-input')
const { index } = require('../lib/v8/registry')
const groups = require('../lib/menugroups')
const menu = require('../lib/modernmenu')

module.exports = async function audit(plugins, root) {
  const idx = index(plugins)
  const registered = fs.readFileSync(path.join(root, 'COMPLETE_COMMAND_LIST.txt'), 'utf8').trim().split(/\r?\n/)
  const auditRows = fs.readFileSync(path.join(root, 'COMMAND_AUDIT.tsv'), 'utf8').trim().split(/\r?\n/).slice(1)
  assert.equal(auditRows.length, registered.length)
  assert.deepEqual(idx.allNames, registered)
  const baseline = idx.displayNames
  assert.ok(baseline.length < new Set(idx.canonical.values()).size)
  assert.deepEqual([...new Set(idx.display.values())].sort(), baseline)
  assert.deepEqual([...idx.display.keys()].sort(), registered)
  for (const family of require('../lib/menu-equivalents.json')) {
    for (const n of family) assert.equal(idx.display.get(n), family[0], n)
  }
  for (const [a,b] of [['ban','unban'],['opengc','closegc'],['weather','weather2'],
    ['ytmp3','ytmp4'],['play','play2'],['play','play3'],['daily','weekly'],['b64enc','b64dec'],
    ['antiimage','antifoto'],['v7storage','storage'],['v7cpu','cpu']]) {
    assert.ok(plugins.has(a) && plugins.has(b), a+' and '+b)
    assert.notEqual(idx.display.get(a),idx.display.get(b))
  }
  assert.equal(groups.groups.length, 13)
  assert.equal(new Set(groups.groups.map(g => g.icon)).size, 13)
  for (const row of auditRows) {
    const [name, , file, cat, flags, primary, , , group, shown, status] = row.split('\t')
    assert.equal(idx.display.get(name), shown, name)
    assert.equal(idx.display.get(shown), shown, shown)
    assert.equal(idx.tags.get(shown), group, name)
    assert.equal(idx.canonical.get(name), primary, name)
    assert.equal(status, name===shown?'shown':idx.canonical.get(shown)===primary?'alias':'equivalent')
    assert.equal(idx.tags.get(name), group, name)
    assert.equal(idx.tags.get(primary), group, name)
    if (flags.includes('owner') || cat === 'owner' || file.startsWith('plugins/owner/')) assert.equal(group, 'owner', name)
    else if (flags.includes('premium') || cat === 'premium' || file.startsWith('plugins/premium/')) assert.equal(group, 'vip', name)
    else if (cat === 'group') assert.ok(['group','set'].includes(group), name)
  }
  for (const [name,id] of Object.entries({antilink:'set',ai:'ai',gpt:'ai',sticker:'create',play:'dl',
    google:'find',calc:'tools',kick:'group',g2048:'play',quran:'islam',menu:'info',hd:'vip',botdp:'owner'}))
    assert.equal(idx.tags.get(name),id,name)

  const expected = new Map()
  let section
  for (const line of fs.readFileSync(path.join(root,'COMMANDS_BY_CATEGORY.txt'),'utf8').trim().split(/\r?\n/)) {
    if (line.startsWith('[')) {
      section = []
      expected.set(line.slice(1,line.indexOf(']')), section)
    } else if (section && line) section.push(line)
  }
  assert.deepEqual(idx.displayGroups, expected)
  const sender = '923111111111@s.whatsapp.net'
  const { generateWAMessageContent, proto } = require('@whiskeysockets/baileys')
  async function capture(input, prefix = '.', role = {}, noMedia = false) {
    const { command, args } = parseCommand(prefix + input, prefix.length)
    const sent = []
    let inFlight = false
    const sock = {
      user: { id: '923000000000@s.whatsapp.net' },
      async sendMessage(jid, content) {
        if (content.image && noMedia) throw Error('Media unavailable')
        assert.equal(inFlight, false)
        inFlight = true
        await new Promise(resolve => setImmediate(resolve))
        assert.equal(jid,sender)
        assert.ok(!content.buttons && !content.sections && !content.interactiveButtons)
        assert.ok(!content.caption || content.caption.length <= 1000)
        sent.push(content)
        inFlight = false
        return { key: { id: String(sent.length) } }
      }
    }
    await plugins.get(command).run({
      sock, command, args, text: args.join(' '), prefix, sender, from: sender, plugins: plugins.catalog,
      msg: { pushName: 'Abdul', key: { remoteJid: sender } }, config: { botName: 'ASTRA BOT' },
      reply: assert.fail, ...role
    })
    assert.ok(!inFlight)
    if (input === 'allmenu' && prefix === '.') {
      for (const message of sent.filter(m => m.text)) {
        const wire = await generateWAMessageContent(message, {})
        const decoded = proto.Message.decode(proto.Message.encode(wire).finish())
        assert.equal(decoded.extendedTextMessage?.text || decoded.conversation, message.text)
      }
    }
    const full = /^(allmenu|menu all|menu text)$/.test(input)
    const parts = sent.map(c=>c.text||c.caption)
    const text = parts.join('\n')
    assert.ok(text.includes('ASTRA BOT') && text.includes('*Description*') && text.includes('*Bio*'))
    if(!noMedia && input!=='menu text') assert.ok(Buffer.isBuffer(sent[0].image))
    for(const part of parts) assert.ok(part.length<=Number(process.env.MENU_TEXT_LIMIT||12000))
    if(full) {
      assert.ok(text.includes(baseline.length.toLocaleString('en-US')+' commands'))
      const names = text.split('\n').filter(l=>l.startsWith('◇  '+prefix)).map(l=>l.slice(3+prefix.length))
      assert.deepEqual(names,[...expected.values()].flat())
    } else {
      const rows=text.split('\n').filter(l=>l.startsWith('◇  '))
      assert.deepEqual(rows,[...expected.keys()].map(id=>'◇  *'+require('../lib/astramenu').titleCase(groups.labelOf(id))+'*'))
      assert.ok(text.includes(prefix+'allmenu'))
    }
    console.log('PASS',input,parts.length,'messages')
  }
  let picker
  await menu.send({sender,from:sender,prefix:'.',config:{richMode:true},sock:{
    sendButtons:async(_,payload)=>{picker=payload},
    sendMessage:async()=>assert.fail('unexpected duplicate menu')
  }},plugins)
  assert.ok(Buffer.isBuffer(picker.image))
  assert.equal((picker.text.match(/^◇  /gm)||[]).length,13)
  const selection=JSON.parse(picker.buttons[0].buttonParamsJson)
  assert.equal(selection.title,'Select Category')
  const rows=selection.sections.flatMap(section=>section.rows)
  assert.deepEqual(new Set(rows.map(row=>row.id)),new Set([...expected.keys()].map(k=>'.menu '+k).concat('.allmenu')))
  for (const r of rows) assert.ok(r.title.startsWith('◇ ')&&r.title.length<=24&&r.description.length<=72)
  const old = process.env.MENU_TEXT_LIMIT
  try {
    delete process.env.MENU_TEXT_LIMIT
    for (const input of ['allmenu','menu all','menu','menu list','listmenu','menu aliases']) await capture(input)
    await capture('allmenu', '!!', { isOwner:true }, true)
    await capture('allmenu', '!', { isPremium:true })
    process.env.MENU_TEXT_LIMIT = '4096'
    await capture('menu text', '/')
  } finally {
    if (old === undefined) delete process.env.MENU_TEXT_LIMIT
    else process.env.MENU_TEXT_LIMIT = old
  }
  // A small registry fits in one message. Test both caption and text delivery.
  const small = new Map([['hello', { category: 'info' }]])
  const smallCtx = { sender, from: sender, config: { botName: 'ASTRA BOT', botdesc: 'Testing', bio: 'Available' } }
  for (const textOnly of [false, true]) {
    const sent = []
    await menu.send({ ...smallCtx, textOnly, sock: { sendMessage: async (_, c) => sent.push(c) } }, small, { all: true })
    // Image mode: card with the header as caption, then text. Text mode: one message.
    assert.equal(sent.length, textOnly ? 1 : 2)
    const body = sent.map(c => c.text || c.caption).join('\n')
    assert.ok(body.includes('Testing\n*Bio*  Available') && body.includes('◇  .hello'))
    assert.equal((body.match(/^◇  /gm) || []).length, 1)
  }
  // Category by number and by name, and an unknown category.
  {
    const sent = []
    const sock = { sendMessage: async (_, c) => sent.push(c) }
    const say = []
    await menu.send({ ...smallCtx, sock, reply: async t => say.push(t) }, small, { only: menu.categoryFilter('11') })
    assert.ok(sent[0].text.includes('◇  .hello'))
    await menu.send({ ...smallCtx, sock, reply: async t => say.push(t) }, small, { only: menu.categoryFilter('99') })
    assert.equal(say.length, 1)
  }
  const catalog = menu.fromCatalog([null, {}, {command:['HELLO','hello']}, {command:'world',category:'missing'}])
  assert.deepEqual(menu.menuGroups(catalog).get('tools'), ['hello','world'])
  catalog.set('newest',{premium:true})
  assert.deepEqual(menu.menuGroups(catalog).get('vip'), ['newest'])
  const extra = [['hello',{owner:true}],['extra',{owner:true}],['extra',{category:'ai'}]]
  assert.deepEqual(menu.menuGroups(catalog, extra).get('owner'), ['extra'])
  assert.equal(menu.menuGroups(catalog).get('owner').length, 0)
  const api = [['short',{name:'endpoint'}], ['endpoint',{name:'endpoint'}], ['other',{name:'endpoint'}]]
  assert.deepEqual(menu.menuGroups(new Map(),api).get('tools'), ['endpoint'])
  assert.deepEqual(menu.menuGroups(new Map(),api.slice(0,1)).get('tools'), ['short'])
  const plain = menu.fromCatalog([{command:['hello','hi']}, {command:['join','leave'],multi:true}])
  assert.deepEqual(menu.menuGroups(plain).get('tools'), ['hello','join','leave'])
  const partial = new Map([['listmenu',{category:'info'}],['menu',{category:'info'}]])
  assert.deepEqual(menu.menuGroups(partial).get('info'),['menu'])
  partial.delete('menu')
  assert.deepEqual(menu.menuGroups(partial).get('info'),['listmenu'])
  partial.set('menu',{category:'info',owner:true})
  assert.deepEqual(menu.menuGroups(partial).get('owner'),['menu'])
  assert.deepEqual(menu.menuGroups(partial).get('info'),['listmenu'])
}
