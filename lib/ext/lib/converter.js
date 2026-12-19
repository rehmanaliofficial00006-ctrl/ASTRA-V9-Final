// cr: Abdul MD
'use strict'
Object.defineProperty(exports, "__esModule", { value: true });
const __hmExports = {};
const { promises } = require('node:fs')
const { join } = require('node:path')
const { execFile } = require('node:child_process')
const run = require('node:util').promisify(execFile)
async function ffmpeg(buffer, args = [], ext = '', ext2 = '') {
  const suffix = s => String(s || '').replace(/[^a-z0-9]/ig,'').slice(0,12) || 'bin'
  const dir = await promises.mkdtemp(join(require('node:os').tmpdir(),'abdul-ffm-'))
  const tmp = join(dir,'input.'+suffix(ext))
  const out = join(dir,'output.'+suffix(ext2))
  const dispose = () => promises.rm(dir,{recursive:true,force:true})
  try {
    await promises.writeFile(tmp,buffer)
    await run('ffmpeg',['-nostdin','-loglevel','error','-y','-i',tmp,...args,out],{timeout:120000})
    const data = await promises.readFile(out)
    await promises.unlink(tmp)
    return {data,filename:out,delete:dispose}
  } catch (err) {
    await dispose().catch(()=>{})
    throw err
  }
}

/**
 * Convert Audio to Playable WhatsApp Audio
 * @param {Buffer} buffer Audio Buffer
 * @param {String} ext File Extension
 * @returns {Promise<{data: Buffer, filename: String, delete: Function}>}
 */
function toPTT(buffer, ext) {
	return ffmpeg(buffer, ['-vn', '-c:a', 'libopus', '-b:a', '128k', '-vbr', 'on'], ext, 'ogg');
}

/**
 * Convert Audio to Playable WhatsApp PTT
 * @param {Buffer} buffer Audio Buffer
 * @param {String} ext File Extension
 * @returns {Promise<{data: Buffer, filename: String, delete: Function}>}
 */
function toAudio(buffer, ext) {
	return ffmpeg(buffer, ['-vn', '-c:a', 'libopus', '-b:a', '128k', '-vbr', 'on', '-compression_level', '10'], ext, 'opus');
}

/**
 * Convert Audio to Playable WhatsApp Video
 * @param {Buffer} buffer Video Buffer
 * @param {String} ext File Extension
 * @returns {Promise<{data: Buffer, filename: String, delete: Function}>}
 */
function toVideo(buffer, ext) {
	return ffmpeg(buffer, ['-c:v', 'libx264', '-c:a', 'aac', '-ab', '128k', '-ar', '44100', '-crf', '32', '-preset', 'slow'], ext, 'mp4');
}



Object.defineProperty(__hmExports, "toAudio", { enumerable: true, get: () => toAudio });
Object.defineProperty(__hmExports, "toPTT", { enumerable: true, get: () => toPTT });
Object.defineProperty(__hmExports, "toVideo", { enumerable: true, get: () => toVideo });
Object.defineProperty(__hmExports, "ffmpeg", { enumerable: true, get: () => ffmpeg });
Object.defineProperties(exports, Object.getOwnPropertyDescriptors(__hmExports));
