'use strict'
const assert = require('node:assert/strict')
const v9 = require('../lib/v9')
const noop = async () => {}
async function main(){
  for (const options of [{method:'POST'}, {method:'DELETE'}, {body:'a'}, {output:'file'}, {retries:0}]) {
    let calls=0
    await v9.request(async()=>{calls++;return {status:503}},options,noop)
    assert.equal(calls,1)
  }
  let calls=0
  const result=await v9.request(async()=>{
    if(++calls===1)throw Object.assign(Error(),{code:'ECONNRESET'})
    return {status:200}
  },{},noop)
  assert.equal(result.status,200)
  assert.equal(v9.recovery.recovered,1)
  calls=0
  await v9.request(async()=>{calls++;return {status:503}},{retries:999},noop)
  assert.equal(calls,3)
  for(const status of [401,403,429]){
    calls=0
    await v9.request(async()=>{calls++;return {status}},{},noop)
    assert.equal(calls,1)
  }
  calls=0
  await assert.rejects(v9.request(async()=>{calls++;throw Error('SSRF blocked')},{},noop))
  assert.equal(calls,1)
  const store={data:{exp:{1111111:99,2222222:200,3333333:90000000}},save(){}}
  assert.deepEqual(v9.subscriptions(store.data.exp,100),{active:2,due:1})
  const sent=[]
  const run=()=>v9.remind(store,async id=>sent.push(id),100)
  await Promise.all([run(),run()])
  await run()
  assert.deepEqual(sent,['2222222'])
  store.data.exp[2222222]++
  await v9.remind(store,async()=>{throw Error()},100)
  await run()
  assert.equal(sent.length,2)
  const route=require('../lib/portal-pwa')
  function read(path){
    let data
    assert.ok(route(path,{writeHead:code=>assert.equal(code,200),end:b=>{data=b}}))
    return data
  }
  const manifest=JSON.parse(read('/astra.webmanifest'))
  for(const icon of manifest.icons) assert.equal(read(icon.src).readUInt32BE(16),parseInt(icon.sizes))
  new (require('vm').Script)(read('/astra-sw.js'))
  console.log('PASS V9 retry bounds, non-replay, reminder deduplication, renewal, manifest, worker and icons')
}
main().catch(e=>{console.error(e);process.exitCode=1})
