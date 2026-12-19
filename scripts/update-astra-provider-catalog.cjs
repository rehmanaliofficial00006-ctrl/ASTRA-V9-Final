'use strict'
// Reconcile new provider plugins with the existing checked-in command index without
// loading all 4,000+ legacy plugins. Run npm run commands after installing dependencies
// to independently regenerate the entire registry and menu.
const fs = require('node:fs')
const path = require('node:path')
const root = path.join(__dirname,'..')
const files = ['ai/astrai','ai/astracode','ai/astrasummary','ai/astratranslate','ai/astrarewrite','ai/astraquiz','ai/kyzzask','ai/aquaask','search/astracountry','search/astrapins','owner/astravoice','owner/providerstatus','owner/providertest','info/providermenu','downloader/xv','downloader/ph','downloader/xn','downloader/rtd','search/vsearchapi','search/vsearch']
const catalog = path.join(root,'COMMAND_AUDIT.tsv')
const [header,...lines] = fs.readFileSync(catalog,'utf8').trim().split(/\r?\n/)
const map = new Map(lines.map(l=>{const r=l.split('\t');return [r[0],r]}))
const {groupForRoute,groups}=require('../lib/menugroups')
const providerMap = require('../lib/v8/providers.json')
for (const row of map.values()) {
  if(row[2]==='plugins/search/bingimage.js')row[11]='FAA_API_KEY'
  if(row[2]==='plugins/search/carianime.js')row[11]='-'
  if(row[2]==='plugins/ai/haimiyaaivn.js'){row[4]='owner';row[8]='owner'}
}
providerMap['search/bingimage.js']='FAA_API_KEY'
delete providerMap['search/carianime.js']
for(const f of files){
  const file='plugins/'+f+'.js',full=path.join(root,file),plugin=require(full)
  Object.defineProperty(plugin,'__file',{value:full})
  for(const n of plugin.command){
    if(map.has(n) && map.get(n)[2]!==file) throw Error('Command clash: '+n)
    const primary=plugin.command[0]
    const group=groupForRoute(primary,plugin,n)
    const flags=[plugin.owner?'owner':'',plugin.private?'private':''].filter(Boolean).join(',')||'-'
    map.set(n,[n,'loaded',file,plugin.category,flags,primary,n===primary?'primary':'alias','unverified',group,primary,n===primary?'shown':'alias',plugin.apiKeyName||'-'])
  }
  if(plugin.apiKeyName)providerMap[f+'.js']=plugin.apiKeyName
}
const names=[...map.keys()].sort()
const shown=names.filter(n=>map.get(n)[10]==='shown')
fs.writeFileSync(catalog,header+'\n'+names.map(n=>map.get(n).join('\t')).join('\n')+'\n')
fs.writeFileSync(path.join(root,'COMPLETE_COMMAND_LIST.txt'),names.join('\n')+'\n')
const sections=['Menu commands: '+shown.length+' | Registered names: '+names.length,'Catalog updated from existing audit and new provider modules. Run npm run commands for full registry regeneration.']
for(const group of groups){
  const parts=shown.filter(n=>map.get(n)[8]===group.id)
  sections.push('','['+group.id+'] '+group.label+' ('+parts.length+')',...parts)
}
fs.writeFileSync(path.join(root,'COMMANDS_BY_CATEGORY.txt'),sections.join('\n')+'\n')
fs.writeFileSync(path.join(root,'lib/v8/providers.json'),JSON.stringify(Object.fromEntries(Object.entries(providerMap).sort(([a],[b])=>a<b?-1:a>b?1:0)),null,2)+'\n')
const checks='COMMAND-RUN-AUDIT.tsv'
const [runHeader,...runLines]=fs.readFileSync(path.join(root,checks),'utf8').trim().split(/\r?\n/)
const runMap=new Map(runLines.map(l=>[l.split('\t')[0],l.split('\t')]))
for(const f of files){
  const plugin=require(path.join(root,'plugins',f+'.js'))
  for(const n of plugin.command)runMap.set('.'+n,['.'+n,'plugins/'+f+'.js',f.startsWith('search/vsearch')?'video search unit tests':f.startsWith('downloader/')?'private downloader unit tests':'new provider unit tests',f.startsWith('search/vsearch')?'mocked; see test:video-search':f.startsWith('downloader/')?'mocked; see test:private-downloaders':'mocked; see test:providers','no live traffic','help / mock response',plugin.apiKeyName||'-'])
}
for(const r of runMap.values()){
  if(r[1]==='plugins/search/bingimage.js')r[6]='FAA_API_KEY'
  if(r[1]==='plugins/search/carianime.js')r[6]='-'
  if(r[1]==='plugins/ai/haimiyaaivn.js'){r[2]='owner gate changed; not rerun';r[3]='-';r[4]='-';r[5]='-'}
}
fs.writeFileSync(path.join(root,checks),runHeader+'\n'+[...runMap.keys()].sort().map(n=>runMap.get(n).join('\t')).join('\n')+'\n')
const audit=['# ASTRA V9 provider update — catalog audit','','The catalog includes '+names.length+' names and '+shown.length+' displayed entries after duplicate removal. The old Fish Audio commands moved to the owner menu to protect credits. Full legacy runtime regeneration requires npm dependencies.','', '| Category ID | Registered names | Displayed |','| --- | ---: | ---: |']
for(const g of groups)audit.push('| '+g.id+' | '+names.filter(n=>map.get(n)[8]===g.id).length+' | '+shown.filter(n=>map.get(n)[8]===g.id).length+' |')
audit.push('| Total | '+names.length+' | '+shown.length+' |','')
fs.writeFileSync(path.join(root,'ASTRA-Menu-Audit.md'),audit.join('\n'))
console.log('Provider catalog:',names.length,'registered;',shown.length,'displayed; 21 new names')
