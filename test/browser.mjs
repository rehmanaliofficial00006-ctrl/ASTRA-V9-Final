// Offline fixture for hosts with Chromium and FFmpeg. No external resources.
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import sharp from 'sharp'
import { handler } from '../lib/elysia/plugins/tools/storyedit.js'
import { launch, publicPage } from '../lib/browser.mjs'
import ffpath from '../lib/ffpath.js'

const photo = await sharp({create:{width:60,height:90,channels:3,background:'#254856'}}).jpeg().toBuffer()
let image
const sock = {
  downloadMediaMessage: async () => photo,
  sendMessage: async (_, body) => { if (body.image) image = body.image },
}
await handler({key:{remoteJid:'test'}, message:{imageMessage:{}},reply:assert.fail}, {sock,args:['Abdul','MD','<test>']})
const meta = await sharp(image).metadata()
assert.deepEqual([meta.format,meta.width,meta.height],['jpeg',720,1280])
console.log('PASS storyedit JPEG 720 x 1280')
ffpath.install()
const folder = mkdtempSync(join(tmpdir(),'abdul-recorder-'))
let browser
try {
  browser = await launch()
  const page = await publicPage(browser)
  await page.setViewport({width:400,height:300})
  await page.setContent('<body style="background:teal">Abdul MD</body>')
  const file = join(folder,'fixture.mp4')
  const recorder = await page.screencast({path:file,format:'mp4',fps:25})
  try {
    for(let i=0;i<10;i++) {
      await page.evaluate(n => {document.body.textContent = 'Abdul MD ' + n}, i)
      await delay(100)
    }
  } finally { await recorder.stop() }
  const buffer = readFileSync(file)
  assert.equal(buffer.toString('ascii',4,8),'ftyp')
  assert.ok(buffer.includes(Buffer.from('mdat')))
  console.log('PASS MP4 recording',buffer.length,'bytes')
} finally {
  if (browser) await browser.close()
  rmSync(folder,{recursive:true,force:true})
}
