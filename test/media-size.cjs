'use strict'
const test=require('node:test'),assert=require('node:assert/strict')
const fs=require('node:fs'),os=require('node:os'),path=require('node:path')
const media=require('../lib/v8/media')
test('1 GiB audio and video boundary with sparse files and a mock socket', async t=>{
  const old=process.env.MD_MEDIA_MB
  process.env.MD_MEDIA_MB='1024'
  const folder=fs.mkdtempSync(path.join(os.tmpdir(),'astra-size-'))
  t.after(()=>{fs.rmSync(folder,{recursive:true,force:true});if(old===undefined)delete process.env.MD_MEDIA_MB;else process.env.MD_MEDIA_MB=old})
  const size=1024**3
  assert.equal(media.limit(),size)
  const out=[],sock={sendMessage:async(j,p)=>out.push(p)}
  for (const [kind,filename,mime] of [['audio','test.mp3','audio/mpeg'],['video','test.mp4','video/mp4']]) {
    const f=path.join(folder,filename)
    fs.writeFileSync(f,'')
    const send=()=>media.sendLocal(sock,'test',{},f,kind,{filename,mime},assert.fail)
    fs.truncateSync(f,size)
    await send()
    assert.equal(out.at(-1).document.url,f)
    assert.equal(out.at(-1).mimetype,mime)
    fs.truncateSync(f,size+1)
    await assert.rejects(send,/exceeds/)
    fs.truncateSync(f,12*1048576)
    await send()
    assert.equal(out.at(-1)[kind].url,f)
  }
  assert.equal(out.length,4)
})
