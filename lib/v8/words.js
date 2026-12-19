'use strict'
const codes=['roman','en','ur','hi']
const labels=['Roman Urdu','English','اردو','हिन्दी']
const messages={
hello:'Assalam o Alaikum|Hello|السلام علیکم|नमस्ते',
next:'Agla|Next|اگلا|अगला',prev:'Pichla|Previous|پچھلا|पिछला',home:'Shuru|Home|آغاز|होम',back:'Wapas|Back|واپس|वापस',
categories:'Zumeray|Categories|زمرے|श्रेणियाँ',choose:'Chunein|Choose|منتخب کریں|चुनें',all:'Sab commands|All commands|تمام کمانڈز|सभी कमांड',
profile:'Darja|Rank|درجہ|रैंक',limit:'Baqi limit|Limit left|باقی حد|बाकी सीमा',speed:'Jawab|Response|جواب|जवाब',mode:'Tareeqa|Mode|طریقہ|मोड',uptime:'Chalte hue|Uptime|دورانیہ|अवधि',
info:'Tafseel|Details|تفصیل|जानकारी',use:'Tareeqa|Usage|طریقہ|इस्तेमाल',example:'Misaal|Example|مثال|उदाहरण',aliases:'Doosre naam|Aliases|دوسرے نام|दूसरे नाम',permission:'Ijazat|Permission|اجازت|अनुमति',
allUsers:'Sab ke liye|Everyone|سب کے لیے|सबके लिए',check:'Plugin ki sharaait dekhein|Check plugin requirements|پلگ ان کی شرائط دیکھیں|प्लगइन की शर्तें देखें',
fav:'Pasandeeda|Favorites|پسندیدہ|पसंदीदा',recent:'Haal ki commands|Recent commands|حالیہ کمانڈز|हाल के कमांड',empty:'Fehrist khaali hai.|No entries yet.|فہرست خالی ہے۔|सूची खाली है।',
bad:'Ye command nahi mili. Milti julti commands dekhein.|Command unavailable. Try a suggestion.|کمانڈ نہیں ملی۔ تجاویز دیکھیں۔|कमांड नहीं मिली। सुझाव देखें।',
saved:'Aap ki tabdeeli mehfooz ho gayi.|Changes saved.|تبدیلی محفوظ ہو گئی۔|बदलाव सहेजे गए।',
private:'Apni fehrist private chat mein dekhein.|Use private chat for personal lists.|نجی چیٹ استعمال کریں۔|निजी चैट में देखें।',
owner:'🔒 Ye command sirf bot owner istemal kar sakta hai.|Bot owner only.|صرف بوٹ کا مالک استعمال کر سکتا ہے۔|सिर्फ़ बॉट मालिक के लिए।',
group:'Ye command group mein istemal karein.|Use this command in a group.|گروپ میں استعمال کریں۔|ग्रुप में इस्तेमाल करें।',
admin:'Ye command sirf group admin ke liye hai.|Group admin only.|صرف گروپ ایڈمن کے لیے۔|सिर्फ़ ग्रुप एडमिन के लिए।',
botAdmin:'Pehle bot ko group admin banayein.|Make the bot a group admin first.|بوٹ کو ایڈمن بنائیں۔|बॉट को एडमिन बनाएं।',
premium:'👑 Ye feature sirf premium users ke liye hai.|Premium users only.|صرف پریمیم صارفین کے لیے۔|सिर्फ़ प्रीमियम के लिए।',
wait:'Thora intezar karein, phir koshish karein.|Please try again shortly.|کچھ دیر بعد کوشش کریں۔|थोड़ी देर बाद फिर कोशिश करें।',
failed:'Kaam mukammal nahi hua. Dobara koshish karein.|Could not finish. Try again.|دوبارہ کوشش کریں۔|फिर से कोशिश करें।',
photo:'Tasveer bhejein ya us ka jawab dein.|Attach or reply to an image.|تصویر بھیجیں۔|तस्वीर भेजें।',
welcome:'Khush aamdeed, {mention}!|Welcome, {mention}!|خوش آمدید، {mention}!|स्वागत है, {mention}!',
goodbye:'Allah Hafiz, {mention}!|Goodbye, {mention}!|خدا حافظ، {mention}!|अलविदा, {mention}!',
rules:'Qawaneen|Rules|قواعد|नियम',members:'Arkaan|Members|ارکان|सदस्य',language:'Zaban|Language|زبان|भाषा',more:'Mazeed|More|مزید|और',yes:'Haan|Yes|ہاں|हाँ',no:'Nahi|No|نہیں|नहीं'
}
function t(ctx,k) {
  const code=ctx.lang||require('./store').language(ctx.sender,ctx.from)
  const a=messages[k]?.split('|')
  return a?.[codes.indexOf(code)]||a?.[0]||k
}
function parse(s) {
  return [['roman','romanurdu','ru','ur-pk','roman-urdu'],['en','english'],['ur','urdu','اردو'],['hi','hindi','हिन्दी','हिंदी']].map((a,i)=>a.includes(s.toLowerCase().replace(/\s/g,''))?codes[i]:null).find(Boolean)
}
module.exports={codes,labels,t,parse}
