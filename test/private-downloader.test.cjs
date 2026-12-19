'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const os=require('node:os')
const {parseLink,buildArgs,childEnv,getMedia,make,MAX_BYTES,INLINE_MAX_BYTES,catalogAction,readCatalog,catalogPath}=require('../lib/private-video-download')
const xv='https://www.xvideos.com/video123456/test'
const ph='https://www.pornhub.com/view_video.php?viewkey=test000'
test('site-specific direct links accepted, tracking stripped, non-video and deceptive hosts rejected',()=>{
  assert.equal(parseLink('xv',xv+'?tracking=test#fragment'),xv)
  assert.equal(parseLink('ph',ph+'&tracking=test#fragment'),ph)
  for(const x of ['http://www.xvideos.com/video123456/test','https://xvideos.com.evil.test/video123456/test','https://xvideos.com@evil.test/video123456/test','https://xvideos.com:8080/video123456/test','https://www.xvideos.com/?k=search',ph,'https://127.0.0.1/video123456/test',xv+' --bad']) assert.equal(parseLink('xv',x),null)
  assert.equal(parseLink('ph','https://www.pornhub.com/view_video.php?viewkey=one123&viewkey=two123'),null)
})
test('arguments disable config, cookies, playlists, retries; enforce size and single URL',()=>{
  const args=buildArgs(xv,'/tmp/test')
  for(const a of ['--ignore-config','--no-cookies','--no-cookies-from-browser','--no-playlist','--max-filesize','--max-downloads'])assert.ok(args.includes(a))
  assert.equal(args.at(-2),'--');assert.equal(args.at(-1),xv)
  assert.equal(MAX_BYTES,300_000_000)
  assert.equal(args[args.indexOf('--max-filesize')+1],String(MAX_BYTES))
  for(const a of ['--cookies','--cookies-from-browser','--proxy','--username','--password','--geo-bypass','--allow-unplayable-formats'])assert.ok(!args.includes(a))
  process.env.KYZZ_API_KEY='TEST-KEY'
  process.env.YTDLP_PROXY='TEST-PROXY'
  assert.equal(childEnv('/tmp/test').KYZZ_API_KEY,undefined)
  assert.equal(childEnv('/tmp/test').YTDLP_PROXY,undefined)
})
test('valid MP4 mock returned; temporary directories removed on success and failure',async()=>{
  let dir
  const good=Buffer.from([0,0,0,16,102,116,121,112,105,115,111,109,0,0,0,0])
  const r=await getMedia(xv,async(u,d)=>{dir=d;await fs.writeFile(path.join(d,'media.mp4'),good)})
  assert.equal(r.size,good.length)
  assert.deepEqual(await fs.readFile(r.file),good)
  await fs.access(dir)
  await r.cleanup()
  await assert.rejects(fs.access(dir))
  await assert.rejects(getMedia(xv,async(u,d)=>{dir=d;await fs.writeFile(path.join(d,'media.mp4'),'invalid image or video')}))
  await assert.rejects(fs.access(dir))
  await assert.rejects(getMedia(xv,async(u,d)=>{dir=d;const f=await fs.open(path.join(d,'media.mp4'),'w');await f.truncate(MAX_BYTES+1);await f.close()}),/size/)
  await assert.rejects(fs.access(dir))
})
test('owner-only, no group or broadcast, opt-in required; authorized invocation uses mock and sends MP4',async()=>{
  let hits=0, delivered=null
  let cleaned=false
  const plugin=make('xv',['xvideos'],async(u)=>{hits++;assert.equal(u,xv);return {file:'/tmp/mock-video.mp4',size:16,cleanup:async()=>{cleaned=true}}})
  const replies=[],ctx={from:'923000000000@s.whatsapp.net',isGroup:false,isOwner:true,text:xv,reply:async t=>replies.push(t),sock:{sendMessage:async(j,m)=>{delivered=m}}}
  process.env.ADULT_DOWNLOADS_ENABLED='1'
  for (const o of [{isOwner:false},{isGroup:true,from:'123@g.us'},{from:'status@broadcast'}])await plugin.run({...ctx,...o})
  assert.equal(hits,0)
  process.env.ADULT_DOWNLOADS_ENABLED='0'
  await plugin.run(ctx);assert.equal(hits,0)
  process.env.ADULT_DOWNLOADS_ENABLED='1'
  await plugin.run(ctx);assert.equal(hits,1);assert.equal(delivered.mimetype,'video/mp4');assert.deepEqual(delivered.video,{url:'/tmp/mock-video.mp4'});assert.equal(cleaned,true)
  assert.equal(plugin.owner,true);assert.equal(plugin.private,true)
  delete process.env.ADULT_DOWNLOADS_ENABLED
})
test('all four command names are registered and both plugins are private and owner-only',()=>{
  const a=require('../plugins/downloader/xv'),b=require('../plugins/downloader/ph')
  assert.deepEqual(a.command,['xv','xvideos']);assert.deepEqual(b.command,['ph','pornhub'])
  assert.ok(a.owner&&a.private&&b.owner&&b.private)
})

test('300 MB boundary file is accepted without buffering all data',async()=>{
  const good=Buffer.from([0,0,0,16,102,116,121,112,105,115,111,109,0,0,0,0])
  const result=await getMedia(xv,async(u,d)=>{
    const f=await fs.open(path.join(d,'media.mp4'),'w')
    await f.write(good)
    await f.truncate(MAX_BYTES)
    await f.close()
  })
  try{assert.equal(result.size,MAX_BYTES);assert.equal((await fs.stat(result.file)).size,MAX_BYTES)}
  finally{await result.cleanup()}
  await assert.rejects(fs.access(result.file))
})

test('private catalog saves, searches by title, updates duplicates, validates site and deletes',async()=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'astra-catalog-test-'))
  const file=path.join(dir,'.astra-private','video-catalog.json')
  try{
    assert.equal(readCatalog(file).items.length,0)
    assert.match(catalogAction('xv','add Demo Clip|'+xv,file).message,/ID: 1/)
    assert.match(catalogAction('ph','add Demo Clip Two|'+ph,file).message,/ID: 2/)
    assert.match(catalogAction('xv','add Wrong Host|'+ph,file).message,/Istemal/)
    const hits=catalogAction('xv','search DEMO clip',file).matches
    assert.equal(hits.length,1);assert.equal(hits[0].title,'Demo Clip')
    assert.equal(catalogAction('xv','pick 1',file).url,xv)
    assert.match(catalogAction('ph','pick 1',file).message,/not found/)
    assert.match(catalogAction('xv','add Updated Demo|'+xv,file).message,/updated/)
    assert.equal(readCatalog(file).items.length,2)
    assert.equal(catalogAction('xv','updated',file).matches[0].id,1)
    assert.equal((await fs.stat(file)).mode&0o777,0o600)
    assert.match(catalogAction('xv','remove 1',file).message,/removed/)
    assert.equal(catalogAction('xv','search Demo',file).matches.length,0)
  } finally { await fs.rm(dir,{recursive:true,force:true}) }
})

test('name search results and large-file document delivery preserve file until send is done',async()=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'astra-command-test-'))
  const oldData=process.env.DATA_DIR,oldEnabled=process.env.ADULT_DOWNLOADS_ENABLED
  process.env.DATA_DIR=dir
  process.env.ADULT_DOWNLOADS_ENABLED='1'
  let hits=0,cleaned=false,delivered=null
  const replies=[]
  const source=path.join(dir,'large.mp4')
  await fs.writeFile(source,Buffer.from('mock'))
  const plugin=make('ph',['pornhub'],async(u)=>{
    assert.equal(u,ph);hits++
    return {file:source,size:INLINE_MAX_BYTES+1,cleanup:async()=>{
      cleaned=true;await fs.rm(source,{force:true})
    }}
  })
  const ctx={from:'923000000000@s.whatsapp.net',isGroup:false,isOwner:true,prefix:'.',
    reply:async m=>replies.push(m),sock:{sendMessage:async(j,m)=>{assert.equal(cleaned,false);await fs.access(source);delivered=m}}
  }
  try{
    await plugin.run({...ctx,isOwner:false,text:'add Demo Clip|'+ph})
    assert.equal(readCatalog(catalogPath()).items.length,0)
    await plugin.run({...ctx,text:'add Demo Clip|'+ph})
    await plugin.run({...ctx,text:'search demo'})
    assert.match(replies.at(-1),/1\. Demo Clip/)
    assert.equal(hits,0)
    await plugin.run({...ctx,text:'pick 1'})
    assert.equal(hits,1)
    assert.deepEqual(delivered.document,{url:source})
    assert.equal(delivered.fileName,'video.mp4')
    assert.equal(cleaned,true)
    await assert.rejects(fs.access(source))
  } finally {
    if(oldData===undefined)delete process.env.DATA_DIR;else process.env.DATA_DIR=oldData
    if(oldEnabled===undefined)delete process.env.ADULT_DOWNLOADS_ENABLED;else process.env.ADULT_DOWNLOADS_ENABLED=oldEnabled
    await fs.rm(dir,{recursive:true,force:true})
  }
})
