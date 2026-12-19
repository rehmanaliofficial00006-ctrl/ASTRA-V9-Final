'use strict'
// Optional free English synthetic speech using the host's FFmpeg libflite filter.
// All input is in a private text file, never interpolated into a filter or shell.
const fs = require('node:fs/promises')
const os = require('node:os')
const path = require('node:path')
const {execFile} = require('node:child_process')
const {promisify} = require('node:util')
const exec = promisify(execFile)
let busy = false
async function localVoice(text) {
  if (busy || typeof text !== 'string' || !text.trim() || text.length > 1000 || /[^\x20-\x7e\r\n\t]/.test(text)) throw new Error('local-voice')
  busy = true
  let dir
  try {
    dir = await fs.mkdtemp(path.join(os.tmpdir(),'astra-local-voice-'))
    await fs.writeFile(path.join(dir,'input.txt'),text,{mode:0o600})
    const env = {}
    for(const k of ['PATH','Path','SystemRoot','SYSTEMROOT','WINDIR','LANG','LC_ALL'])if(process.env[k])env[k]=process.env[k]
    await exec(process.env.FFMPEG_PATH || 'ffmpeg',[
      '-nostdin','-hide_banner','-loglevel','error','-f','lavfi',
      '-i','flite=textfile=input.txt:voice=slt','-t','120','-codec:a','libmp3lame',
      '-b:a','64k','-y','output.mp3'
    ],{cwd:dir,env,timeout:30000,maxBuffer:65536,windowsHide:true})
    const file=path.join(dir,'output.mp3'),stat=await fs.stat(file)
    if(!stat.isFile()||stat.size<3||stat.size>1024*1024)throw new Error('local-voice')
    return await fs.readFile(file)
  } finally {
    try {if(dir)await fs.rm(dir,{recursive:true,force:true})}finally {busy=false}
  }
}
module.exports={localVoice}
