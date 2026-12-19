'use strict'
const path = require('node:path')
function displayName(ctx) {
  const key=ctx.msg?.key || {}
  const ids=[ctx.sender,key.participant,key.participantAlt,key.participantPn,
    !ctx.isGroup && ctx.from,!ctx.isGroup && key.remoteJidAlt].filter(Boolean)
  const names=[ctx.msg?.pushName,ctx.pushName,key.fromMe && ctx.sock?.user?.name]
  for(const id of ids) {
    for(const store of [ctx.sock?.contacts,ctx.sock?.store?.contacts]) {
      const contact=store?.get?.(id) || store?.[id]
      names.push(contact?.notify,contact?.name,contact?.verifiedName)
    }
  }
  for(const value of names) {
    if(typeof value!=='string')continue
    const s=value.normalize('NFC').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim()
    if(s && !s.includes('@s.whatsapp.net') && !s.includes('@lid'))return Array.from(s).slice(0,64).join('')
  }
  const phone=ids.find(id=>/^\d+(:\d+)?@s\.whatsapp\.net$/.test(id))
  return phone?'+'+phone.split(/[:@]/)[0]:'Dost'
}
const fontfile=path.join(__dirname,'../assets/fonts/Outfit-Bold.ttf')
async function render(info,background) {
  const sharp=require('sharp')
  const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600">
    <defs><radialGradient id="blue" cx="99%" cy="48%" r="68%">
      <stop stop-color="#063879"/><stop offset="1" stop-color="#020819"/>
    </radialGradient></defs>
    <rect width="1200" height="600" fill="url(#blue)" opacity="${background?0.82:1}"/>
    <path fill="#11def6" d="M75 34 L84 54 L103 62 L84 70 L75 89 L66 70 L47 62 L66 54 Z"/>
    <path d="M52 380H1148" stroke="#7dcfff" stroke-width="3"/>
  </svg>`)
  async function title(value,x,y,size,width,color='#ffffff',right=false) {
    const escaped=String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    const text='<span foreground="'+color+'">'+escaped+'</span>'
    const {data,info}=await sharp({text:{text,font:'Outfit Bold '+size,fontfile,rgba:true}})
      .resize({width,height:135,fit:'inside',withoutEnlargement:true}).png().toBuffer({resolveWithObject:true})
    return {input:data,left:right?x-info.width:x,top:y-Math.round(info.height/2)}
  }
  const blue='#8dccff'
  const layers=await Promise.all([
    title(info.botname.toUpperCase(),119,62,48,780),
    title('V'+(info.versi||require('../package.json').version),1148,62,30,220,blue,true),
    title('U S E R   N A M E',52,176,32,700,'#11def6'),
    title(info.name,52,276,145,1096),
    title('OWNER',52,437,27,355,blue),
    title(info.owner||'AbdulRehman',52,484,39,365),
    title('COMMANDS',454,437,27,295,blue),
    title((info.total??0).toLocaleString('en-US'),454,484,39,295),
    title('CATEGORIES',787,437,27,340,blue),
    title(info.categories??0,787,484,39,340)
  ])
  const base=background?sharp(background).resize(1200,600):sharp({create:{width:1200,height:600,channels:3,background:'#020819'}})
  return base.composite([{input:svg},...layers]).jpeg({quality:94}).toBuffer()
}
module.exports={displayName,render}
