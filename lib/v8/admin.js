'use strict'
const {data,save}=require('./store')
const {codes,labels}=require('./words')
const {themes}=require('./cards')
function view(){
  return {ok:true,settings:data.defaults,languages:codes.map((c,i)=>[c,labels[i]]),themes:themes.map(([name,bg,end,ink])=>({name,bg,end,ink})),...require('./diagnostics').metrics(),status:global.__mainPairState?.status||'starting'}
}
function update(b){
  if (!Number.isInteger(b.theme)||b.theme<1||b.theme>themes.length||!codes.includes(b.lang)||!['rich','text'].includes(b.style))return false
  const d={theme:b.theme,lang:b.lang,style:b.style}
  for(const key of ['caption','welcomeText','goodbyeText']){
    if(typeof b[key]!=='string'||b[key].length>(key==='caption'?240:700))return false
    d[key]=b[key].trim()
  }
  Object.assign(data.defaults,d)
  save(true)
  return true
}
module.exports={view,update}
