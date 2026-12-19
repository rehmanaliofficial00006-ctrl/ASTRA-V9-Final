'use strict'
const assert = require('node:assert/strict')
const { once } = require('node:events')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const http = require('node:http')
const { pathToFileURL } = require('node:url')
process.env.WEBSITE_THEME = 'Orbit'
const { createServer, standalone } = require('../scripts/website.cjs')
const { themes } = require('../apihub/website')

const temp = fs.mkdtempSync(path.join(os.tmpdir(),'astra-website-'))
process.env.DATA_DIR = temp
process.env.OWNER_NUMBER = '12025550199'
process.env.APIHUB_DATA_DIR = path.join(temp,'hub')
process.env.OWNER_MENU_PASSWORD = require('node:crypto').randomBytes(24).toString('hex')
process.env.PORT = '0'
const origin = server => 'http://127.0.0.1:' + server.address().port
function botHttp() {
  // Capture the real HTTP server without starting bot.js. Constrain the test to loopback.
  const {startRailwayServer} = require('../lib/railway-server')
  const listen = http.Server.prototype.listen
  let server
  try {
    http.Server.prototype.listen = function() {
      server=this
      return listen.call(this,0,'127.0.0.1')
    }
    startRailwayServer()
  }finally{http.Server.prototype.listen=listen}
  return server
}
async function run() {
  const {launch} = await import('../lib/browser.mjs')
  const browser = await launch()
  const preview = createServer()
  let app
  const failures = []
  try{
    const page = await browser.newPage()
    page.setDefaultTimeout(5500)
    page.on('pageerror',error=>failures.push(error.message))
    page.on('console',msg=>{if(/Content Security Policy|Uncaught/i.test(msg.text()))failures.push(msg.text().slice(0,100))})
    page.on('request',req=>{if((req.method()!=='GET' && req.url()!==origin(app)+'/admin/api/login')||/^https?:/.test(req.url())&&!req.url().startsWith('http://127.0.0.1:'))failures.push(req.method()+' unexpected request')})
    const file = path.join(temp,'ASTRA-Website.html')
    fs.writeFileSync(file,standalone())
    preview.listen(0,'127.0.0.1')
    await once(preview,'listening')
    assert.equal((await fetch(origin(preview)+'/api/pair')).status,404)
    assert.equal((await fetch(origin(preview)+'/package.json')).status,404)
    assert.equal(new Set(themes.map(t=>t.id)).size,10)
    for(const url of [pathToFileURL(file).href,origin(preview)]) {
      await page.goto(url)
      let frame=page.frames()[1]
      await frame.waitForSelector('.site-dock button')
      assert.equal(await frame.$$eval('.site-dock button',els=>els.length),10)
      assert.equal(await frame.$eval('#ph',el=>el.readOnly),true)
      await frame.click('.srv-btn:nth-child(2)')
      assert.equal(await frame.$eval('.srv-btn.active b',el=>el.textContent),'Nova')
      await frame.click('#t-qr')
      assert.match(await frame.$eval('#go',el=>el.textContent),/QR/)
      await frame.click('#go')
      assert.match(await frame.$eval('#msg',el=>el.textContent),/preview only/)
      await frame.click('#t-code')
      await frame.click('#themeBtn')
      await frame.click('.site-options [data-choose-site="paper"]')
      assert.equal(await frame.evaluate(()=>document.documentElement.dataset.site),'paper')
      await page.reload()
      frame=page.frames()[1]
      await frame.waitForSelector('.site-dock button')
      assert.equal(await frame.evaluate(()=>document.documentElement.dataset.site),'paper')
      await frame.click('.site-dock [data-choose-site="orbit"]')
      await page.keyboard.press('ArrowRight')
      assert.equal(await frame.evaluate(()=>document.documentElement.dataset.site),'lagoon')
      if(url.startsWith('http')) {
        for (const width of [320,390,768,1024,1366,1440]) {
          await page.setViewport({width,height:width===1366?768:900})
          const results=await frame.evaluate(async()=>{
            await document.fonts.ready
            return Array.from(document.querySelectorAll('.site-dock button'),button=>{
              button.click()
              const root = document.documentElement
              const card = document.querySelector('.pair-card').getBoundingClientRect()
              const buttonRect = button.getBoundingClientRect()
              const art = document.querySelector('canvas')
              const painted = art.getContext('2d').getImageData(800,300,1,1).data[3]
              return [root.dataset.site, getComputedStyle(document.body).color, root.scrollWidth<=root.clientWidth &&
                card.left>=0 && card.right<=innerWidth && buttonRect.right<=innerWidth && painted>0 &&
                document.querySelectorAll('.site-dock [aria-pressed=true]').length===1]
            })
          })
          assert.deepEqual(results.map(r=>r[0]),themes.map(t=>t.id))
          assert.equal(new Set(results.map(r=>r[1])).size,10)
          assert.ok(results.every(r=>r[2]),'Overflow or missing art at '+width+' '+JSON.stringify(results.filter(r=>!r[2])))
        }
        console.log('PASS 10 website themes at 320, 390, 768, 1024, 1366 and 1440 px')
      }
      for(const [link,selector] of [['/status','#s .pill'],['/','.site-dock'],['/admin','#pw:disabled'],['/admin/api','#lockPass:disabled']]) {
        const expected=await frame.evaluate(()=>document.documentElement.dataset.site)
        await frame.click('a[href="'+link+'"]')
        await page.waitForFunction(sel=>!!document.querySelector('iframe').contentDocument?.querySelector(sel),{},selector)
        frame=page.frames()[1]
        assert.equal(await frame.evaluate(()=>document.documentElement.dataset.site),expected)
      }
      console.log('PASS '+(url.startsWith('http')?'localhost':'standalone file')+', navigation, saved theme, shortcuts and simulated pairing')
    }
    app=botHttp()
    await once(app,'listening')
    const base=origin(app)
    await page.setViewport({width:390,height:844})
    let expected='orbit'
    for(const [i,route] of ['/','/status','/admin','/admin/api','/admin/yt-cookies'].entries()){
      const res=await page.goto(base+route)
      assert.equal(res.status(),200,route)
      await page.waitForSelector('.site-switch')
      assert.equal(await page.evaluate(()=>document.documentElement.dataset.site),expected)
      if(i===0){
        await page.waitForSelector('#srvGrid > *')
        const applied = await page.$$eval('.site-dock button', buttons => buttons.map(button => {
          button.click()
          return [document.documentElement.dataset.site,button.getAttribute('aria-pressed')]
        }))
        assert.deepEqual(applied, themes.map(t => [t.id, 'true']))
        assert.equal(await page.$eval('#ph', field => field.readOnly), false)
        console.log('PASS all ten illustrated theme controls on the production pairing page')
        await page.click('#t-qr')
        assert.match(await page.$eval('#go',el=>el.textContent),/QR/)
        await page.click('#t-code')
        await page.click('#go')
        assert.match(await page.$eval('#olbl',el=>el.textContent),/INVALID/)
        await page.click('button[onclick="toggleAdminGate()"]')
        assert.ok(await page.$('dialog[open] #adminPass'))
        await page.keyboard.press('Escape')
      }
      await page.click('.site-switch')
      assert.equal(await page.$$eval('#site-picker [data-choose-site]',els=>els.length),10)
      expected=themes[i+1].id
      await page.click('#site-picker [data-choose-site="'+expected+'"]')
      assert.equal(await page.evaluate(()=>document.documentElement.dataset.site),expected)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow on '+route)
      console.log('PASS actual HTTP route '+route+' with website theme '+expected)
    }
    const verify = await fetch(base+'/verify',{headers:{'User-Agent':'TelegramBot'}})
    const redirect = await verify.text()
    assert.match(redirect,/astra\.website\.theme/)
    assert.match(redirect,/id="openWa"/)
    assert.equal((await fetch(base+'/admin/api/overview')).status,401)
    await page.goto(base+'/admin')
    await page.type('#pw',process.env.OWNER_MENU_PASSWORD)
    await page.click('#goBtn')
    await page.waitForSelector('#pulse .k')
    assert.match(await page.$eval('#pulse',el=>el.innerText),/Reads recovered/)
    await page.click('[data-tab="commands"]')
    await page.waitForSelector('#healthFilter')
    await page.select('#healthFilter','🔴')
    console.log('PASS mobile admin login, live metrics and command health filter')
    assert.deepEqual(failures,[])
    console.log('PASS website preview isolation, locked admin endpoint, no browser exceptions')
  } finally {
    await browser.close()
    app?.close()
    preview.close()
  }
}
run().then(()=>process.exit(0)).catch(err=>{console.error(err);process.exit(1)})
process.once('exit',()=>fs.rmSync(temp,{force:true,recursive:true}))

