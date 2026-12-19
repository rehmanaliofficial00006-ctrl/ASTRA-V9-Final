'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const values = {
  KYZZ_API_KEY:'kyzz_TEST_secret_00000',
  NEOXR_API_KEY:'neoxr_TEST_secret_00000',
  CUKI_API_KEY:'cuki_TEST_secret_00000',
  AQUA_API_KEY:'aqua_TEST_secret_00000',
  FISHAUDIO_API_KEY:'fish_TEST_secret_00000',
}
Object.assign(process.env, values, { FISHAUDIO_MODEL:'s3-pro', FISHAUDIO_VOICE_ID:'', OWNER_NUMBER:'923000000000' })
const api = require('../lib/astra-providers')
const json = (data,status=200) => new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json'}})
const keyCheck = (u,init,n) => {
  assert.equal(u.origin,api.PROVIDERS[n].origin)
  assert.equal(init.redirect,'error')
  assert.ok(init.signal)
  if(n==='fishaudio'){
    assert.equal(init.headers.Authorization,'Bearer '+values.FISHAUDIO_API_KEY)
    assert.equal(init.headers.model,'s3-pro')
    assert.equal(u.searchParams.has('apikey'),false)
  }else{
    assert.equal(u.searchParams.get('apikey'),values[api.PROVIDERS[n].env])
    for(const [other,k] of Object.entries(values)) if(other!==api.PROVIDERS[n].env) assert.ok(!String(u).includes(k))
  }
}
test('each key maps to the intended provider and global settings bridge', () => {
  const proc = spawnSync(process.execPath,['-e',`require('./settings.js'); const names={kyzz:'KYZZ_API_KEY',neoxr:'NEOXR_API_KEY',cuki:'CUKI_API_KEY',aqua:'AQUA_API_KEY',fishaudio:'FISHAUDIO_API_KEY'}; for(const [k,v] of Object.entries(names)){if(global.apiKeys[k]!==process.env[v])process.exit(2)}`],{cwd:path.join(__dirname,'..'),encoding:'utf8',env:process.env})
  assert.equal(proc.status,0)
  assert.equal(api.status().filter(p=>p.configured).length,5)
  assert.ok(!JSON.stringify(api.status()).includes(values.KYZZ_API_KEY))
})
test('Kyzz success, encoded input and all supplied secrets redacted', async () => {
  const reply = await api.ask('kyzz','a&b + c?',async(u,i)=>{
    keyCheck(u,i,'kyzz')
    assert.equal(u.pathname,'/api/ai/deepai')
    assert.equal(u.searchParams.get('text'),'a&b + c?')
    return json({status:true,result:{text:'Hello '+values.NEOXR_API_KEY}})
  })
  assert.equal(reply,'Hello [REDACTED]')
})
test('fallback switches provider only on failure; no retries', async () => {
  const calls=[]
  const reply=await api.smartAsk('Hello',undefined,async(u,i)=>{
    const n=u.hostname==='api.kyzzz.xyz'?'kyzz':'aqua'
    calls.push(n);keyCheck(u,i,n)
    if(n==='kyzz')return json({message:'Unauthorized'},403)
    assert.equal(u.pathname,'/api/glm47')
    assert.equal(u.searchParams.get('prompt'),'Hello')
    return json({data:{answer:'Aqua answer'}})
  })
  assert.deepEqual(calls,['kyzz','aqua'])
  assert.deepEqual(reply,{provider:'aqua',answer:'Aqua answer'})
})
test('rate limit, invalid JSON, HTTP and empty responses yield safe errors', async()=>{
  await assert.rejects(()=>api.ask('kyzz','Hi',async()=>json({message:values.KYZZ_API_KEY},429)),e=>e.providerCode==='quota'&&!e.message.includes(values.KYZZ_API_KEY))
  await assert.rejects(()=>api.ask('kyzz','Hi',async()=>new Response('<html>')),{providerCode:'bad'})
  await assert.rejects(()=>api.ask('aqua','Hi',async()=>json({status:true,data:{}})),{providerCode:'bad'})
  await assert.rejects(()=>api.ask('aqua','Hi',async()=>{throw new Error(values.AQUA_API_KEY)}),e=>e.providerCode==='unavailable'&&!e.message.includes(values.AQUA_API_KEY))
  const old=process.env.AQUA_API_KEY;delete process.env.AQUA_API_KEY
  try{await assert.rejects(()=>api.ask('aqua','Hi',async()=>assert.fail('missing key must not fetch')),{providerCode:'missing'})}finally{process.env.AQUA_API_KEY=old}
})
test('Neoxr country formats real fields and rejects error objects',async()=>{
  const text=await api.country('Pakistan',async(u,i)=>{
    keyCheck(u,i,'neoxr');assert.equal(u.pathname,'/api/country');assert.equal(u.searchParams.get('q'),'Pakistan')
    return json({status:true,data:{names:{common:'Pakistan'},population:12345,capitals:[{name:'Islamabad'}],currencies:[{name:'Rupee',symbol:'Rs'}],languages:[{name:'Urdu'}],timezones:['UTC+05:00']}})
  })
  assert.match(text,/Islamabad/);assert.match(text,/12,345/);assert.match(text,/Urdu/)
  await assert.rejects(()=>api.country('Pakistan',async()=>json({status:true,data:{message:'not found'}})),{providerCode:'bad'})
})
test('Cuki Pinterest validates, deduplicates, strips key params and bounds results',async()=>{
  const rows=await api.pins('mountains',async(u,i)=>{
    keyCheck(u,i,'cuki');assert.equal(u.pathname,'/api/search/pinterest');assert.equal(u.searchParams.get('type'),'image')
    return json({data:{results:[
      {title:'A',image_url:'https://i.pinimg.com/a.jpg?apikey=SECRET'},
      {title:'Duplicate',image_url:'https://i.pinimg.com/a.jpg'},
      {title:'Private',image_url:'https://127.0.0.1/a.jpg'},
      ...Array.from({length:9},(_,i)=>({title:'B',image_url:'https://i.pinimg.com/'+i+'.jpg'}))
    ]}})
  })
  assert.equal(rows.length,5);assert.equal(rows[0].link,'https://i.pinimg.com/a.jpg')
  assert.ok(rows.every(x=>x.link.startsWith('https://i.pinimg.com/')))
})
test('Fish Audio sends POST Bearer request to documented API; verifies MP3 bytes',async()=>{
  const buffer=await api.tts('Hello','0123456789abcdef0123456789abcdef',async(u,i)=>{
    keyCheck(u,i,'fishaudio');assert.equal(u.pathname,'/v1/tts');assert.equal(i.method,'POST')
    assert.deepEqual(JSON.parse(i.body),{text:'Hello',format:'mp3',reference_id:'0123456789abcdef0123456789abcdef'})
    return new Response(Buffer.from('ID3mock-audio'),{headers:{'content-type':'audio/mpeg'}})
  })
  assert.equal(buffer.toString(),'ID3mock-audio')
  await assert.rejects(()=>api.tts('Hi','invalid',async()=>assert.fail('invalid voice must not fetch')),{providerCode:'input'})
  await assert.rejects(()=>api.tts('Hi','',async()=>json({error:'no audio'})),{providerCode:'bad'})
  await assert.rejects(()=>api.tts('Hi','',async()=>json({},402)),{providerCode:'billing'})
  const result=await api.test('fishaudio',async()=>assert.fail('test must not consume audio credits'))
  assert.match(result.result,/Key loaded/)
})
test('response body limits enforced',async()=>{
  await assert.rejects(()=>api.ask('kyzz','Hi',async()=>new Response('a'.repeat(2*1024*1024+1))),{providerCode:'bad'})
})
test('all new commands dispatch as runnable plugins and owner checks deny nonowners',async()=>{
  const modules=[
    'ai/astrai','ai/astracode','ai/astrasummary','ai/astratranslate','ai/astrarewrite','ai/astraquiz','ai/kyzzask','ai/aquaask',
    'search/astracountry','search/astrapins','owner/astravoice','owner/providerstatus','owner/providertest','info/providermenu'
  ]
  const registered=new Map(),{registerPlugins,triggers}=require('../lib/plugin-registry')
  const found=modules.map(m=>{const f=path.join(__dirname,'../plugins',m+'.js');return {file:m+'.js',full:f,plugin:require(f)}})
  assert.deepEqual(registerPlugins(found,registered,[],path.join(__dirname,'../plugins')),[])
  const routes=found.flatMap(x=>triggers(x.plugin))
  assert.equal(routes.length,15); assert.equal(new Set(routes).size,15)
  for(const n of routes){assert.equal(typeof registered.get(n).run,'function')}
  const out=[]
  const ctx={isOwner:false,text:'Hello',prefix:'.',reply:msg=>out.push(msg),sock:{sendMessage:()=>assert.fail('unauthorized voice send')}}
  for (const n of ['astravoice','fishsay','providerstatus','providertest']) await registered.get(n).run(ctx)
  assert.equal(out.length,4);assert.ok(out.every(x=>x.includes('owner')))
  assert.ok(!JSON.stringify(out).includes(values.FISHAUDIO_API_KEY))
  // Mock the real command context and API fetch, not a WhatsApp connection.
  const oldFetch=global.fetch;global.fetch=async(u,i)=>{
    if(u.hostname==='api.fish.audio')return new Response(Buffer.from('ID3test'),{headers:{'content-type':'audio/mpeg'}})
    return json({status:true,result:'Test result'})
  }
  try {
    await registered.get('astrai').run({...ctx,text:'What is Node?'})
    assert.match(out.at(-1),/Test result/)
    await registered.get('astratranslate').run({...ctx,text:'Urdu|Hello'})
    assert.match(out.at(-1),/Test result/)
    await registered.get('providermenu').run({...ctx,text:'kyzz'})
    assert.match(out.at(-1),/Kyzz Commands/)
    let sent
    await registered.get('astravoice').run({...ctx,isOwner:true,from:'test',msg:{},sock:{sendMessage:(jid,m)=>{sent=m}}})
    assert.equal(sent.mimetype,'audio/mpeg');assert.equal(sent.audio.toString(),'ID3test')
  } finally{global.fetch=oldFetch}
})

test('Fish billing failure is explicit and a selected Fish voice is never replaced by local speech',async()=>{
  const prev=global.fetch, old=process.env.FISHAUDIO_LOCAL_FALLBACK
  global.fetch=async()=>json({},402);process.env.FISHAUDIO_LOCAL_FALLBACK='0'
  const plugin=require('../plugins/owner/astravoice'), replies=[]
  const ctx={isOwner:true,text:'Hello',reply:async x=>replies.push(x),sock:{sendMessage:()=>assert.fail('unexpected audio')},prefix:'.'}
  try {
    await plugin.run(ctx)
    assert.match(replies.at(-1),/billing/);assert.match(replies.at(-1),/local\|Hello/)
    process.env.FISHAUDIO_LOCAL_FALLBACK='1'
    await plugin.run({...ctx,text:'0123456789abcdef0123456789abcdef|Hello'})
    assert.match(replies.at(-1),/billing/);assert.doesNotMatch(replies.at(-1),/Trying free local/)
  }finally{global.fetch=prev;if(old===undefined)delete process.env.FISHAUDIO_LOCAL_FALLBACK;else process.env.FISHAUDIO_LOCAL_FALLBACK=old}
})
