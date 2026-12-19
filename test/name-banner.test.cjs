'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const {displayName,render}=require('../lib/name-banner')
test('group banners identify the sender and never use the group name',()=>{
  const context={sender:'123@lid',isGroup:true,from:'999@g.us',msg:{key:{participantAlt:'12345@s.whatsapp.net'}},sock:{contacts:{'999@g.us':{name:'Group'}}}}
  assert.equal(displayName(context),'+12345')
  context.sock.contacts['12345@s.whatsapp.net']={name:'Ali'}
  assert.equal(displayName(context),'Ali')
  context.msg.pushName='Sara'
  assert.equal(displayName(context),'Sara')
})
test('parallel banner renders keep sender names separate and escape markup',async()=>{
  const draw=name=>render({name,botname:'ASTRA BOT'})
  const [a,b,c]=await Promise.all([draw('Ali'),draw('عبدالرحمن ✨ <A&B>'),draw('Ali')])
  assert.ok(a.equals(c))
  assert.ok(!a.equals(b))
  assert.equal((await require('sharp')(b).metadata()).width,1200)
})
