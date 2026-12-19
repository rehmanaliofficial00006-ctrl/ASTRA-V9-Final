'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const {make,normalizeResults,apiSearch,keylessSearch,nonAdult,saveSession,loadSession}=require('../lib/video-search-command')
const a={title:'Python tutorial',url:'https://www.youtube.com/watch?v=abcdefghijk',duration:'12:00',author:{name:'Tutorials'},type:'video'}
const b={title:'Learn Node.js',videoId:'zyxwvutsrqp',duration:'10:00',type:'video'}
const json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{'content-type':'application/json'}})
test('Neoxr uses documented endpoint, encoded query and only its configured key',async()=>{
  process.env.NEOXR_API_KEY='TEST_NEOXR_KEY'
  const data=await apiSearch('Python & Node.js',async(u,init)=>{
    assert.equal(u.origin,'https://api.neoxr.eu');assert.equal(u.pathname,'/api/yts')
    assert.equal(u.searchParams.get('q'),'Python & Node.js')
    assert.equal(u.searchParams.get('apikey'),'TEST_NEOXR_KEY')
    assert.equal(init.redirect,'error')
    return json({status:true,data:[a,b]})
  })
  assert.equal(normalizeResults(data).length,2)
  await assert.rejects(()=>apiSearch('Python',async()=>json({message:'auth'},403)),{providerCode:'denied'})
})
test('keyless search passes query directly to its own engine without using Neoxr',async()=>{
  const old=global.fetch
  global.fetch=async()=>assert.fail('No provider fetch should be made by mock keyless path')
  try{
    const data=await keylessSearch('Python',async q=>{assert.equal(q,'Python');return{videos:[a]}})
    assert.equal(normalizeResults(data)[0].title,'Python tutorial')
  }finally{global.fetch=old}
})
test('result normalization accepts only valid YouTube video identifiers and deduplicates',()=>{
  const rows=normalizeResults({data:{results:[
    a,a,b,{title:'External',url:'https://not-youtube.example/watch?v=abcdefghijk'},
    {title:'Redirect',url:'https://youtube.com.evil.test/watch?v=abcdefghijk'},
    {title:'Bad id',url:'https://www.youtube.com/watch?v=x'},
    {title:'Live',url:'https://www.youtube.com/watch?v=11111111111',isLive:true},
    {title:'Age restricted',url:'https://www.youtube.com/watch?v=22222222222',age_limit:18},
    {title:'Explicit site search',url:'https://www.youtube.com/watch?v=33333333333',type:'playlist'},
    {title:'Mismatch',videoId:'11111111111',url:'https://www.youtube.com/watch?v=44444444444'}
  ]}})
  assert.equal(rows.length,2);assert.equal(rows[0].channel,'Tutorials')
  assert.equal(rows[1].url,'https://www.youtube.com/watch?v=zyxwvutsrqp')
  assert.ok(!nonAdult('adult video search'))
})
test('sessions expire in five minutes',()=>{
  saveSession('test-key',[a],1000)
  assert.equal(loadSession('test-key',300999).rows[0],a)
  assert.equal(loadSession('test-key',301000),null)
})
test('both commands isolate search methods and result selection; large videos send as document',async()=>{
  process.env.NEOXR_API_KEY='TEST_NEOXR_KEY'
  let calls=0,keyless=0,uploads=0,cleaned=0
  const replies=[],media=[]
  const getVideo=async url=>({file:url.endsWith('abcdefghijk')?'/tmp/mock-a.mp4':'/tmp/mock-b.mp4',size:url.endsWith('abcdefghijk')?100:100_000_000,cleanup:async()=>{cleaned++}})
  const pa=make('api',{search:async q=>{calls++;assert.equal(q,'Python');return {data:[a]}},getVideo})
  const pk=make('keyless',{search:async q=>{keyless++;assert.equal(q,'Node');return {videos:[b]}},getVideo})
  const ctx={isOwner:true,isGroup:false,from:'923000000000@s.whatsapp.net',sender:'923000000000@s.whatsapp.net',prefix:'.',reply:async r=>replies.push(r),sock:{sendMessage:async(j,m)=>{uploads++;media.push(m)}}}
  await pa.run({...ctx,isOwner:false,text:'Python'})
  await pa.run({...ctx,isGroup:true,text:'Python'})
  await pa.run({...ctx,text:'adult videos'})
  assert.equal(calls,0)
  await pa.run({...ctx,text:'Python'})
  await pk.run({...ctx,text:'Node'})
  assert.equal(calls,1);assert.equal(keyless,1)
  await pa.run({...ctx,text:'pick 1'})
  await pk.run({...ctx,text:'pick 1'})
  assert.equal(uploads,2);assert.equal(cleaned,2)
  assert.deepEqual(media[0].video,{url:'/tmp/mock-a.mp4'})
  assert.deepEqual(media[1].document,{url:'/tmp/mock-b.mp4'})
  assert.equal(media[1].fileName,'video.mp4')
  assert.ok(replies.some(t=>t.includes('Neoxr API results')))
  assert.ok(replies.some(t=>t.includes('Keyless YouTube results')))
})
test('API failure does not silently fallback and failed search invalidates previous result',async()=>{
  process.env.NEOXR_API_KEY='TEST_NEOXR_KEY'
  let fail=false,hits=0
  const replies=[],ctx={isOwner:true,isGroup:false,from:'923000000002@s.whatsapp.net',prefix:'.',reply:async r=>replies.push(r)}
  const plugin=make('api',{search:async()=>{hits++;if(fail)throw new Error('unavailable');return {data:[a]}},getVideo:async()=>assert.fail('stale results must not download')})
  await plugin.run({...ctx,text:'Python'})
  fail=true;await plugin.run({...ctx,text:'Python'})
  await plugin.run({...ctx,text:'pick 1'})
  assert.equal(hits,2);assert.match(replies.at(-1),/Pehle/)
  delete process.env.NEOXR_API_KEY
  await plugin.run({...ctx,text:'Python'});assert.match(replies.at(-1),/NEOXR_API_KEY/)
  assert.equal(hits,2)
})
test('both new plugin names are distinct and only API method declares key',()=>{
 const x=require('../plugins/search/vsearchapi'),y=require('../plugins/search/vsearch')
 assert.deepEqual(x.command,['vsearchapi']);assert.deepEqual(y.command,['vsearch']);assert.equal(x.apiKeyName,'NEOXR_API_KEY');assert.equal(y.apiKeyName,undefined)
})

test('native public HTML search encodes query, sends no API key, bounds responses and parses videos',async()=>{
  const {ytSearchNative}=require('../lib/ext/src/scraper/ytsearch-safe.js')
  const vr={videoRenderer:{videoId:'abcdefghijk',title:{runs:[{text:'Public tutorial'}]},lengthText:{simpleText:'1:00'}}}
  const html='<script>var ytInitialData = '+JSON.stringify({contents:[vr]})+';</script>'
  const data=await ytSearchNative('public & tutorial',async(u,init)=>{
    assert.equal(u.origin,'https://www.youtube.com');assert.equal(u.searchParams.get('search_query'),'public & tutorial')
    assert.equal(u.searchParams.has('apikey'),false);assert.equal(init.redirect,'error');assert.ok(init.signal)
    return new Response(html)
  })
  assert.equal(normalizeResults(data)[0].id,'abcdefghijk')
  await assert.rejects(()=>ytSearchNative('tutorial',async()=>new Response('blocked',{status:403})))
  await assert.rejects(()=>ytSearchNative('tutorial',async()=>new Response('x'.repeat(5*1024*1024+1))))
})
