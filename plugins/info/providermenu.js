'use strict'
const fs = require('node:fs')
const path = require('node:path')
const api = require('../../lib/astra-providers')
const EXTRA = {
  kyzz:['astrai','astracode','astrasummary','astratranslate','astrarewrite','astraquiz','kyzzask'],
  aqua:['astrai','astracode','astrasummary','astratranslate','astrarewrite','astraquiz','aquaask'],
  neoxr:['astracountry'], cuki:['astrapins'], fishaudio:['astravoice','fishsay'],
}
function commands(provider) {
  const setting = api.PROVIDERS[provider].env
  const names = new Set(EXTRA[provider])
  try {
    const lines = fs.readFileSync(path.join(__dirname,'../../API-KEY-COMMANDS.txt'),'utf8').split(/\r?\n/)
    for (const line of lines) {
      const m = line.match(/^\[([^\]]+)\]\s+(.+)$/)
      if (!m || !m[1].split(/\s*(?:\+|,|\bOR\b)\s*/).includes(setting)) continue
      for (const value of m[2].split(/,\s*/)) if (/^\.[a-z0-9_-]+$/i.test(value.trim())) names.add(value.trim().slice(1))
    }
  } catch {}
  return [...names].sort()
}
module.exports = {
  name:'providermenu', command:['providermenu'], category:'info', desc:'API provider command menu with paging', usage:'.providermenu [provider] [page]',
  async run(ctx) {
    const p = ctx.prefix || '.'
    const [name,pageRaw] = String(ctx.text || '').toLowerCase().trim().split(/\s+/)
    if (!name || !Object.hasOwn(EXTRA,name)) {
      return ctx.reply('🌐 *ASTRA V9 API MENU*\n\n' + Object.keys(EXTRA).map(n=>api.PROVIDERS[n].name+' — '+p+'providermenu '+n+' ('+commands(n).length+' listed names)').join('\n') + '\n\nNew AI: '+p+'astrai, '+p+'astracode, '+p+'astrasummary, '+p+'astratranslate, '+p+'astrarewrite, '+p+'astraquiz\nOwner: '+p+'providerstatus, '+p+'providertest, '+p+'astravoice\n\nProvider quotas and access still apply.')
    }
    const names = commands(name), pages = Math.max(1,Math.ceil(names.length/25))
    const page = Math.max(1,Math.min(pages,parseInt(pageRaw,10)||1))
    return ctx.reply('🌐 *'+api.PROVIDERS[name].name+' Commands* ('+page+'/'+pages+')\n\n'+names.slice((page-1)*25,page*25).map(n=>p+n).join('\n')+'\n\nUse '+p+'providermenu '+name+' '+Math.min(page+1,pages)+' for next page. Owner/access and other keys may be required.')
  },
}
