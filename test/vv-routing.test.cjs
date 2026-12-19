'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const vo=require('../lib/viewonce')
const plugin=require('../plugins/tools/rvo')
test('connected account identity keeps LID and phone separate',()=>{
  assert.equal(vo.selfPersonalJid({user:{id:'123:2@s.whatsapp.net'}}),'123@s.whatsapp.net')
  assert.equal(vo.selfPersonalJid({user:{id:'456:3@lid'}}),'456@lid')
  assert.equal(vo.selfPersonalJid({}),null)
})
test('aliases provide feedback in invoking chat and never post media in groups',async()=>{
  const replies=[]
  const ctx={reply:t=>replies.push(t),sock:{user:{id:'123:3@s.whatsapp.net'},sendMessage:assert.fail},
    msg:{key:{remoteJid:'987@g.us',fromMe:true},message:{conversation:'.vv'}}}
  for(const command of plugin.command) {
    await plugin.run({...ctx,command})
    assert.match(replies.at(-1),/reply/)
  }
  ctx.msg.key.fromMe=false
  await plugin.run({...ctx,command:'vv'})
  assert.match(replies.at(-1),/owner/)
})
test('quoted photo, video and audio use connected self chat only',async t=>{
  const baileysPath=require.resolve('@whiskeysockets/baileys')
  const original=require.cache[baileysPath].exports
  const voPath=require.resolve('../lib/viewonce')
  const previous=require.cache[voPath]
  t.after(()=>{require.cache[baileysPath].exports=original;require.cache[voPath]=previous})
  require.cache[baileysPath].exports={...original,downloadMediaMessage:async()=>Buffer.from('mock media')}
  delete require.cache[voPath]
  const {runVV}=require('../lib/viewonce')
  for(const kind of ['image','video','audio']){
    const sent=[]
    const sock={user:{id:'123:3@s.whatsapp.net'},sendMessage:async(j,p)=>sent.push({j,p})}
    const contextInfo={stanzaId:'test-'+kind,quotedMessage:{[kind+'Message']:{caption:'Example'}}}
    const msg={key:{remoteJid:'456@g.us',fromMe:true,id:'cmd'},message:{extendedTextMessage:{text:'.vv',contextInfo}}}
    await runVV({sock,msg,cmdName:'vv',reply:assert.fail})
    assert.equal(sent[0].j,'123@s.whatsapp.net')
    assert.ok(Buffer.isBuffer(sent[0].p[kind]))
    assert.ok(sent.filter(m=>m.j===msg.key.remoteJid).every(m=>m.p.react))
  }
})
