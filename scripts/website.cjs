'use strict'

// Standalone preview of the same templates the bot serves. Do not load bot.js, config, sessions or secrets here.
const fs = require('node:fs')
const http = require('node:http')
const path = require('node:path')
const portal = require('../lib/portal-ui')
const { STATUS_HTML, ADMIN_HTML } = require('../lib/webadmin-ui')
const site = require('../apihub/website')
const sample = {
  ok:true, totalUsed:32, totalCapacity:100,
  servers:['Atlas','Nova'].map((name,i)=>({
    name, id:i+1, region:['Asia','Europe'][i], used:[18,14][i],
    max:50, full:false, healthy:true, enabled:true
  }))
}

function previewPage(content) {
  return content
    .replaceAll('Abdul MD','ASTRA')
    .replace('<body>', '<body><div class="site-preview"><a href="/">← Pairing portal</a>Local preview · Sample data</div>')
    .replaceAll('type="password"', 'type="password" disabled')
    .replaceAll('placeholder="Enter password"', 'placeholder="Disabled in preview"')
    .replace('<button id="goBtn"', '<button disabled id="goBtn"')
    .replace('<button id="unlockBtn" onclick="loginOwner()"', '<button disabled id="unlockBtn"')
}

function previewPages() {
  const api = fs.readFileSync(path.join(__dirname,'../apihub/public/index.html'),'utf8')
  // Only the API sign-in view is included. No API client or private console operations.
  const lock = api.slice(0,api.indexOf('<main class="wrap hide" id="appMain">'))
    .replace('class="wrap hide" id="v_lock"','class="wrap" id="v_lock"')
    .replace('Checking server…','Preview mode')
    .replace(' onkeydown="if(event.key===\'Enter\')loginOwner()"','')
    .replace(' onclick="if(appUnlocked)nav(\'home\')"','')
  return {
    pair:portal({
      botname:'ASTRA', upMin:391, c:{minRefs:5}, mainConnected:true, totalUsed:sample.totalUsed,
      totalCap:sample.totalCapacity, topHtml:'<div class="lb-row"><span>Example user</span><b>5 valid</b></div>', sample
    }),
    status:previewPage(STATUS_HTML({
      bot:'ASTRA', main:'connected', publicPairing:true, api:{ok:true,ms:61}, uptime:391*60,
      pairs24:38, servers:sample.servers
    })),
    admin:previewPage(ADMIN_HTML(true)),
    api:previewPage(site.decorate(lock+'</body></html>'))
  }
}
function standalone() {
  const pages = JSON.stringify(previewPages()).replace(/</g,'\\u003c')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data:; frame-src 'self' about:; connect-src 'none'; form-action 'none'; base-uri 'none'">
  <title>ASTRA — Website themes</title><link rel="icon" href="data:,">
  <style>*{border:0;margin:0}html,body,iframe{display:block;width:100%;height:100%;background:#090c1d}</style>
  </head><body><iframe title="ASTRA website"></iframe><script>
  const pages=${pages};
  const frame=document.querySelector('iframe');
  const routes={'/':'pair','/status':'status','/admin':'admin','/admin/api':'api'};
  let active='';
  function show(){
    const name=location.hash.slice(1);
    const key=Object.hasOwn(pages,name)?name:'pair';
    frame.srcdoc=pages[key];
  }
  frame.addEventListener('load',()=>{
    const win=frame.contentWindow,doc=frame.contentDocument;
    if(!doc||!win.AstraWebsite)return;
    if(active)win.AstraWebsite.select(active,false);
    doc.addEventListener('astra:theme',event=>{active=event.detail});
    doc.addEventListener('click',event=>{
      const a=event.target.closest('a');
      if(!a)return;
      event.preventDefault();
      const path=a.getAttribute('href');
      if(Object.hasOwn(routes,path))location.hash=routes[path];
    });
    win.focus();
  });
  addEventListener('hashchange',show);
  show();
  </script></body></html>`
}
function createServer() {
  const html = standalone()
  return http.createServer((req,res)=>{
    if(!['GET','HEAD'].includes(req.method) || req.url.split('?')[0]!=='/') {
      res.writeHead(404);res.end('Not found');return
    }
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
    res.end(req.method==='HEAD'?'':html)
  })
}
module.exports={createServer,standalone}
if(require.main===module){
  const server = createServer()
  const port = Number(process.env.WEBSITE_PORT || 4173)
  server.on('error',err=>{
    if(err.code==='EADDRINUSE')server.listen(0,'127.0.0.1')
    else throw err
  })
  server.on('listening',()=>{
    const url='http://127.0.0.1:'+server.address().port+'/'
    console.log('ASTRA website preview  '+url+'\nUse Themes or the arrow keys to switch designs. Press Ctrl+C to stop.')
    if(process.platform==='win32' && process.argv.includes('--open')){
      require('node:child_process').execFile('explorer.exe',[url])
    }
  })
  server.listen(port,'127.0.0.1')
}
