'use strict'
const icons = [192,512].map(n=>({src:'/astra-'+n+'.png',sizes:n+'x'+n,type:'image/png'}))
const manifest = { name:'ASTRA Pairing',short_name:'ASTRA',start_url:'/',scope:'/',display:'standalone',
  background_color:'#101c33',theme_color:'#101c33',icons }
// Pass credentials, API calls and private pages straight through. Never cache pairing data.
const worker = `
self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || req.mode !== 'navigate' || new URL(req.url).pathname !== '/') return
  event.respondWith(fetch(req).catch(()=>new Response(
    '<meta name="viewport" content="width=device-width"><title>ASTRA</title><main style="font:18px system-ui;padding:10vw">ASTRA is offline. Reconnect to pair a device.<p><a href="/">Try again</a></p></main>',
    {headers:{'Content-Type':'text/html; charset=utf-8'}})))
})`
const files = new Map([['/astra.webmanifest',['application/manifest+json',JSON.stringify(manifest)]],
  ['/astra-sw.js',['application/javascript',worker]]])
for(const icon of icons) files.set(icon.src,[icon.type,require('fs').readFileSync(require('path').join(__dirname,'../assets',icon.src))])
module.exports = (pathname,res) => {
  if(!files.has(pathname)) return false
  const [type,content]=files.get(pathname)
  res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache'})
  res.end(content)
  return true
}
