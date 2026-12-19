'use strict'

// Only repeat bounded, buffered reads. Never re-run a WhatsApp handler.
const recovery = { retries: 0, recovered: 0 }
async function request(read, options = {}, pause = ms => new Promise(resolve => setTimeout(resolve, ms))) {
  const safe = /^(GET|HEAD)$/i.test(options.method || 'GET') &&
    options.body == null && !options.output && !options.signal
  const count = Number(options.retries ?? 1)
  const max = safe && Number.isFinite(count) ? Math.min(2, Math.max(0, Math.floor(count))) : 0
  for (let i = 0; ; i++) {
    try {
      const response = await read()
      if (i && response.status >= 200 && response.status < 300) recovery.recovered++
      if (i >= max || ![408,500,502,503,504].includes(response.status) || response.headers?.['retry-after']) return response
    } catch (err) {
      if (i >= max || (!['ECONNRESET','ETIMEDOUT','EAI_AGAIN','EPIPE'].includes(err.code) &&
        !/^Request timeout after \d+ms$/.test(err.message))) throw err
    }
    await pause(300 * 2 ** i + Math.floor(Math.random()*100))
    recovery.retries++
  }
}

const day = 86400000
function subscriptions(exp, now = Date.now()) {
  let active = 0, due = 0
  for (const end of Object.values(exp)) {
    if (end <= now) continue
    active++
    if (end <= now + day) due++
  }
  return { active, due }
}

let busy = false
async function remind(store, send, now = Date.now()) {
  if (busy) return
  busy = true
  try {
    const { exp } = store.data
    const notified = store.data.notified ||= {}
    for (const id of Object.keys(notified)) if (exp[id] !== notified[id]) delete notified[id]
    let budget = 10
    for (const [id,end] of Object.entries(exp)) {
      if (!/^\d{5,15}$/.test(id) || end <= now || end > now + day || notified[id] === end || exp[id] !== end) continue
      if (budget-- <= 0) break
      try {
        await send(id,end)
        notified[id] = end
        store.save()
      } catch { /* eligible on next sweep */ }
    }
  } finally { busy = false }
}

function intent(text) {
  for (const [pattern, name] of [
    [/sticker|سٹیکر|स्टिकर/,'sticker'],
    [/weather|mausam|mosam|موسم|मौसम/,'weather'],
    [/translate|tarjuma|ترجمہ|अनुवाद/,'translate'],
    [/song|audio|gana|gaana|گانا|गाना/,'play'],
    [/youtube|video download|ویڈیو|वीडियो/,'ytmp4'],
    [/premium|subscription|پریمیم|प्रीमियम/,'premium'],
    [/usage|meri history|استعمال|इस्तेमाल/,'myusage'],
    [/language|zaban|زبان|भाषा/,'language'],
    [/remove background|background hata/,'removebg']
  ]) if (pattern.test(text)) return name
}
module.exports = { request, recovery, remind, subscriptions, intent }
