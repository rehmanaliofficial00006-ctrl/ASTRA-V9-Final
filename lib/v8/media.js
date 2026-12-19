'use strict'
const fs=require('node:fs'),path=require('node:path')
const {safeFetch}=require('../safefetch')
const {randomUUID}=require('node:crypto')
const sharp=require('sharp')
const temp=path.join(__dirname,'../../tmp')
const limit=mb=>Math.max(1,Math.min(1024,Number(process.env.MD_MEDIA_MB)||Number(mb)||1024))*1048576
async function transfer(url,headers,maxBytes,output,progress) {
  const res=await safeFetch(url,{headers,maxBytes,timeout:60000,retries:0,output,progress})
  if(!res.ok)throw Object.assign(Error('HTTP '+res.status),{response:{status:res.status}})
  if(/text\/html/i.test(res.headers.get('content-type')))throw Object.assign(Error('HTML response'),{response:{status:403}})
  return res
}
async function deliver(sock,from,msg,item,caption,opts) {
  const {sendBuffer,kindOf,buildHeadersForUrl,maxMB}=opts
  const file=path.join(temp,'md8-'+randomUUID())
  fs.mkdirSync(temp,{recursive:true})
  const progress=text=>{if(msg?.key)Promise.resolve().then(()=>sock.sendMessage(from,{react:{text,key:msg.key}})).catch(()=>{})}
  let large=false
  const meter=(bytes,total)=>{
    if(!large&&Math.max(total,bytes)>8*1048576){large=true;progress('⬇️')}
  }
  try{
    const headers=buildHeadersForUrl(item.url,item.headers)
    let result
    for(let i=0;i<3;i++){
      try{
        result=await transfer(item.url,i===2?{Accept:'*/*'}:headers,limit(maxMB),file,meter)
        if(!result.bytes)throw Error('Empty response')
        break
      }catch(e){
        if(i===2||/SSRF|Response size|blocked|redirects/i.test(e.message))throw e
        fs.rmSync(file,{force:true})
        await new Promise(r=>setTimeout(r,300*(i+1)))
      }
    }
    const detected=await import('file-type').then(m=>m.fileTypeFromFile(file)).catch(()=>null)
    const mime=detected?.mime||item.mime||String(result.headers.get('content-type')||'').split(';')[0]
    if (/^(text\/|application\/(?:json|xml))/i.test(mime) && ['audio','video'].includes(item.type)) throw Error('Invalid media response')
    const kind=kindOf(mime,item.filename,item.type)
    const filename=path.basename(String(item.filename||('Abdul-MD.'+(detected?.ext||'bin')))).slice(0,140)
    if(large)progress('📤')
    if(kind==='image'&&result.bytes>4*1048576&&['image/png','image/jpeg'].includes(mime)){
      const img=sharp(file,{limitInputPixels:48000000})
      if(!(await img.metadata()).hasAlpha){
        const scaled=await img.rotate().resize({width:2560,height:2560,fit:'inside',withoutEnlargement:true}).jpeg({quality:88}).toBuffer()
        return await sendBuffer(sock,from,msg,scaled,kind,{filename,caption,mime:'image/jpeg'})
      }
    }
    if(result.bytes>8*1048576){
      const send=sock.__rawSend||sock.sendMessage.bind(sock)
      const field=result.bytes>16*1048576?'document':kind
      return await send(from,{[field]:{url:file},caption,mimetype:mime||'application/octet-stream',fileName:filename},{quoted:msg})
    }
    return await sendBuffer(sock,from,msg,await fs.promises.readFile(file),kind,{filename,caption,mime})
  } finally {await fs.promises.rm(file,{force:true,maxRetries:2}).catch(()=>{})}
}
async function sendLocal(sock,from,msg,file,kind,meta,sendBuffer) {
  const {size}=await fs.promises.stat(file)
  if (!size || size>limit()) throw Error('Empty file or download exceeds '+limit()/1048576+' MB')
  if(size<=8*1048576) return sendBuffer(sock,from,msg,await fs.promises.readFile(file),kind,meta)
  const send=sock.__rawSend || sock.sendMessage.bind(sock)
  const field=size>16*1048576?'document':kind
  return send(from,{[field]:{url:file},fileName:meta.filename,mimetype:meta.mime||'application/octet-stream',caption:meta.caption},{quoted:msg})
}
module.exports={limit,transfer,deliver,sendLocal}
