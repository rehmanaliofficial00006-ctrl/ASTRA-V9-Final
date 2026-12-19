'use strict'
const {AsyncLocalStorage}=require('node:async_hooks')
const scope=new AsyncLocalStorage()
const words=require('./words')
const phrases={
  'berhasil dibuat':'Tayyar ho gaya.|Created.|تیار ہو گیا۔|तैयार है।',
  'berhasil dihapus':'Hata diya gaya hai.|Removed.|ہٹا دیا گیا۔|हटा दिया गया।',
  'berhasil diubah':'Tabdeeli mehfooz ho gayi.|Updated.|تبدیلی محفوظ ہے۔|बदलाव सहेजा गया।',
  'berhasil dikirim':'Paigham bhej diya gaya hai.|Sent.|پیغام بھیج دیا۔|भेज दिया गया।',
  'berhasil disimpan':'saved','saved':'saved','settings saved':'saved','success':'Kaam mukammal ho gaya.|Done.|کام مکمل ہوا۔|काम पूरा हुआ।',
  'tunggu sebentar':'wait','please wait':'wait','sedang diproses':'wait','processing':'wait',
  'gagal':'failed','terjadi kesalahan':'failed','an error occurred':'failed','gagal mendownload':'Download nahi hua. Link check karein.|Download failed. Check the link.|لنک چیک کریں۔|लिंक जाँचें।',
  'perintah tidak ditemukan':'bad','command not found':'bad','khusus owner':'owner','owner only':'owner','fitur ini khusus owner':'owner',
  'khusus grup':'group','group only':'group','khusus admin':'admin','admin only':'admin','khusus premium':'premium',
  'contoh':'example','example':'example','penggunaan':'use','usage':'use','cara penggunaan':'use','kembali':'back','back':'back','selanjutnya':'next','next':'next','sebelumnya':'prev','previous':'prev',
  'masukkan teks':'Matn likhein.|Enter text.|متن لکھیں۔|टेक्स्ट लिखें।',
  'kirim gambar':'photo','reply gambar':'photo','send an image':'photo',
  'waktu habis':'Waqt khatam ho gaya.|Time is up.|وقت ختم ہو گیا۔|समय समाप्त।',
  'jawaban benar':'Bilkul sahi jawab!|Correct answer!|درست جواب!|सही जवाब!',
  'jawaban salah':'Jawab durust nahi. Dobara koshish karein.|Incorrect answer. Try again.|جواب غلط ہے۔|फिर कोशिश करें।'
}
function run(ctx,fn) {
  return scope.run({lang:require('./store').language(ctx.sender,ctx.from),verbatim:!!ctx.verbatim},fn)
}
function local(s) {
  const ctx=scope.getStore()
  if(!ctx||ctx.verbatim||typeof s!=='string'||s.length>8000)return s
  return s.split('\n').map(line=>{
    const m=/^([\s*•│❌✅⏳⚠️]*)([\p{L} ]+?)([.!:* ]*)$/u.exec(line)
    if(!m)return line
    const k=m[2].toLowerCase()
    const value=Object.hasOwn(phrases,k)?phrases[k]:null
    let result
    if(value)result=value.includes('|')?value.split('|')[words.codes.indexOf(ctx.lang)]:words.t(ctx,value)
    else if(ctx.lang==='roman'){
      const dict=require('../i18n-dict')
      if(Object.hasOwn(dict,k)&&k.includes(' '))result=dict[k]
    }
    return typeof result==='string'?m[1]+result+m[3].replace(/^[.!]+/,''):line
  }).join('\n')
}
function content(c){
  if(!scope.getStore()||!c||typeof c!=='object') return c
  let r=c
  for(const k of ['text','caption','title','footer','body']){
    const v=local(c[k])
    if(v!==c[k]){if(r===c)r={...c};r[k]=v}
  }
  return r
}
module.exports={run,local,content,current:()=>scope.getStore()}
