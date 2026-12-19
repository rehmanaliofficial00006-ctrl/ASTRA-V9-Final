'use strict'

// Both servers use this module. Bundle once so the embedded API hub needs no new asset routes.
const fs = require('node:fs')
const path = require('node:path')
const themes = require('./themes.json')
const requested = String(process.env.WEBSITE_THEME || '').toLowerCase()
const defaultId = (themes.find(t=>t.id===requested || t.name.toLowerCase()===requested) || themes[0]).id
const read = (name, encoding = 'utf8') => fs.readFileSync(path.join(__dirname, name), encoding)
const vars = themes.map(({ id, name, mode, sky, radius, ...palette }) =>
  'html:root[data-site="' + id + '"]{color-scheme:' + mode + ';--radius:' + radius + 'px;' +
  Object.entries(palette).map(([k, v]) => '--' + k + ':' + v + ';').join('') + '}'
).join('\n')

const head = '<style>@font-face{font-family:SiteDisplay;font-weight:700 900;font-display:swap;src:url(data:font/woff;base64,' +
  read('display.woff', 'base64') + ')}\n' + vars + '\n' + read('site.css') + '</style>' +
  '<script>(()=>{\nconst defaultId=' + JSON.stringify(defaultId) + ';\nconst themes=' + JSON.stringify(themes) + ';\n' + read('landscape.js') + '\n' + read('picker.js') + '\n})()</script>'
// The verification redirect only needs the chosen colors while opening WhatsApp.
const redirectHead = '<style>' + vars + '</style><script>(()=>{let id=' + JSON.stringify(defaultId) +
  ';try{id=localStorage.getItem("astra.website.theme")||id}catch{}document.documentElement.dataset.site=' +
  JSON.stringify(themes.map(t=>t.id)) + '.includes(id)?id:' + JSON.stringify(defaultId) + '})()</script>'
const art = '<canvas class="site-landscape" width="1440" height="720" aria-hidden="true"></canvas>'
const signArt = '<div class="art site-art">' + art + '</div>'
function decorate(html) {
  return html.toString().replace('<!--site-head-->', () => head).replace('<!--site-art-->', () => signArt)
}
module.exports = { head, redirectHead, art, signArt, decorate, themes }
