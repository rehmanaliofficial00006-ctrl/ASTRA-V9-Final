'use strict'
const {execFile} = require('node:child_process')
const {resolveDataPath,atomicWriteAsync}=require('./atomic')
const marker='uploaded:menu.mp3'
const file=()=>resolveDataPath('menu-media','menu.mp3')
const max=8*1024*1024
async function upload(data,patch) {
  if(typeof data!=='string'||data.length>Math.ceil(max/3)*4+128||!/^data:[^,]{0,75};base64,/.test(data))throw Error('MP3 upload invalid (max 8 MB).')
  const buf=Buffer.from(data.slice(data.indexOf(',')+1),'base64')
  if(buf.length>max||buf.length<256)throw Error('MP3 file 8 MB tak honi chahiye.')
  await new Promise((resolve,reject)=>{
    const child=execFile('ffprobe',['-v','error','-protocol_whitelist','pipe','-select_streams','a:0','-show_entries','stream=codec_name','-of','csv=p=0','pipe:0'],
      {timeout:10000,maxBuffer:4096},(err,out)=>{
        if(err?.code==='ENOENT')return reject(Error('ffprobe missing. Install FFmpeg.'))
        if(err||out.trim()!=='mp3')return reject(Error('Valid MP3 song select karein.'))
        resolve()
      })
    child.stdin.on('error',()=>{})
    child.stdin.end(buf)
  })
  await atomicWriteAsync(file(),buf)
  patch.menuAudio=marker
  patch.menuWithAudio=true
}
module.exports={marker,file,upload}
