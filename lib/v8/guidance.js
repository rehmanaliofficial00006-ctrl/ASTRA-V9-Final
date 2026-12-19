'use strict'
// Only sourced display metadata enters this module. Never rewrite the command or its arguments.
const examples={
  play:'Dil Dil Pakistan',sticker:'crop',s:'crop',calc:'12 + 5',weather:'Lahore',google:'Karachi',ytsearch:'Pakistan',
  translate:'en Salam',aifilter:'list',bankwithdraw:'100',color:'#039d75',hitungstok:'100 10 3',bagikelompok:'2 | Ali, Sara, Noor, Bilal',
  songlyrics:'Dil Dil Pakistan',pin2:'Lahore',bingimg:'Badshahi Masjid',help:'ping',qr:'Abdul MD',brat:'Salam',searchcmd:'audio'
}
const descriptions={
  sticker:'Tasveer, GIF ya video ka jawab de kar sticker banayein.',s:'Tasveer, GIF ya video ka jawab de kar sticker banayein.',
  play:'Gaane ka naam ya YouTube link bhej kar audio hasil karein.',aifilter:'Tasveer par apni pasand ka AI filter lagayein.',
  calc:'Hisab lagayein.',weather:'Apne shehar ka mausam dekhein.',google:'Google par talash karein.',ytsearch:'YouTube par video dhoondein.',
  register:'Bot par apna naam darj karein.',unreg:'Apni registration khatam karein.',groupinfo:'Group ki tafseel dekhein.',
  rules:'Group ke qawaneen dekhein.',opengc:'Group mein sab ko paigham bhejne dein.',closegc:'Sirf admins ko paigham bhejne dein.',
  color:'Rang ka code aur us se milte julte rang dekhein.',removebg:'Tasveer ka pas manzar hatayein.',qr:'Matn ka QR code banayein.',
  ytmp3:'YouTube video ki audio hasil karein.',ytmp4:'YouTube video download karein.',premium:'Premium ki sharaait dekhein.'
}
const samples=new Map([
  ['text','Salam Pakistan'],['teks','Salam Pakistan'],['message','Assalam o Alaikum'],['pesan','Salam'],['query','Lahore'],['kata key','Lahore'],
  ['keyword','Lahore'],['name','Ali'],['nama','Ali'],['username','abdul'],['city','Lahore'],['number','5'],['angka','5'],['num1','10'],['num2','2'],
  ['description','Badshahi Masjid at sunrise'],['deskripsi','Badshahi Masjid at sunrise'],['judul','Pakistan'],['judul lagu','Dil Dil Pakistan'],
  ['command','ping'],['link','https://example.org/'],['url','https://example.org/'],['angka...','1 2 3']
])
function sample(n,usage,p) {
  if(Object.hasOwn(examples,n))return examples[n]
  if(p.owner||p.admin||p.premium||p.category==='owner'||p.category==='premium')return
  let missing=false
  const a=usage.replace(/\[[^\]]*\]/g,'').replace(/<([^>]+)>/g,(_,v)=>{
    const val=samples.get(v.toLowerCase())
    if(!val||val.includes('example.org'))missing=true
    return val||''
  }).trim()
  if(!missing && usage.includes('<') && !/[<>|\\@()[\]]/.test(a) && a.length<75 && !/\b(?:add|del|set|ban|kick|pay|transfer|reset|buy)\b/i.test(a))return a
}
function desc(n,p,lang) {
  const meta=p.hints?.[n]||{}
  const title=meta.desc||p.descs?.[n]||p.desc||''
  if(lang!=='roman'||p.v8)return title
  if(Object.hasOwn(descriptions,n))return descriptions[n]
  return title.replace(/^banayein Image Text ke sath Effect (.*)/i,'$1 ke andaaz mein matn ki tasveer banayein.')
    .replace(/^Feature (.+)$/i,'$1 ka istemal karein.').replace(/^Talash: /,'Talash karein • ')
    .replace(/^(?:Show|Display) (.+)$/,'$1 dekhein.').replace(/^search karein Music se berbagai Source$/i,'Mukhtalif jagahon se gaane dhoondein.')
}
module.exports={sample,desc}
