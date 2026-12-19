'use strict'
// Provider credentials never enter plugin source; use environment variables.
const { redactSecrets } = require('./security')
const PROVIDERS = Object.freeze({
  kyzz: { name: 'Kyzz', env: 'KYZZ_API_KEY', origin: 'https://api.kyzzz.xyz' },
  neoxr: { name: 'Neoxr', env: 'NEOXR_API_KEY', origin: 'https://api.neoxr.eu' },
  cuki: { name: 'Cuki', env: 'CUKI_API_KEY', origin: 'https://api.cuki.biz.id' },
  aqua: { name: 'Aqua', env: 'AQUA_API_KEY', origin: 'https://free-restapi.biz.id' },
  fishaudio: { name: 'Fish Audio', env: 'FISHAUDIO_API_KEY', origin: 'https://api.fish.audio' },
})
const messages = {
  missing: 'API key configure nahi hai', denied: 'API ne access reject kiya (key/account/endpoint check karein)',
  quota: 'Request ya credit limit poori ho gayi', unavailable: 'API server filhal available nahi',
  timeout: 'API response timeout', bad: 'API ka valid result nahi mila', busy: 'API requests busy hain, thori der baad try karein',
  input: 'Input ghalat ya bohot lamba hai', billing: 'Provider credits/billing check karein',
}
function failure(code) {
  return Object.assign(new Error(messages[code] || messages.bad), { providerCode: code })
}
const keyOf = name => String(process.env[PROVIDERS[name]?.env] || '').trim()
function redactProviderKeys(value) {
  let text = typeof value === 'string' ? value : String(value ?? '')
  for (const p of Object.keys(PROVIDERS)) {
    const k = keyOf(p)
    if (k) text = text.split(k).join('[REDACTED]')
  }
  return text
}
function safeText(value, max = 10000) { return redactSecrets(redactProviderKeys(value)).trim().slice(0, max) }
const last = new Map()
const active = new Map()
async function readBounded(res, max) {
  const length = Number(res.headers.get('content-length'))
  if (length > max) { await res.body?.cancel().catch(() => {}); throw failure('bad') }
  if (!res.body) throw failure('bad')
  const reader = res.body.getReader()
  let bytes = 0
  const chunks = []
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > max) throw failure('bad')
      chunks.push(Buffer.from(value))
    }
  } finally {
    await reader.cancel().catch(() => {})
    reader.releaseLock()
  }
  if (!bytes) throw failure('bad')
  return Buffer.concat(chunks, bytes)
}
function httpFailure(status) {
  if ([401, 403].includes(status)) return 'denied'
  if (status === 402) return 'billing'
  if (status === 429) return 'quota'
  if (status >= 500) return 'unavailable'
  return 'bad'
}
async function request(name, path, params, options = {}) {
  const p = PROVIDERS[name], key = keyOf(name)
  if (!p || !key) throw failure('missing')
  if ((active.get(name) || 0) >= 2) throw failure('busy')
  const url = new URL(path, p.origin)
  if (url.origin !== p.origin || url.protocol !== 'https:') throw failure('bad')
  const headers = { Accept: options.audio ? 'audio/mpeg, application/octet-stream' : 'application/json' }
  for (const [k, v] of Object.entries(params || {})) url.searchParams.set(k, String(v))
  const init = { method: options.body ? 'POST' : 'GET', headers, redirect: 'error', signal: AbortSignal.timeout(options.audio ? 35000 : (options.timeoutMs || 18000)) }
  if (name === 'fishaudio') {
    headers.Authorization = 'Bearer ' + key
    headers['Content-Type'] = 'application/json'
    headers.model = process.env.FISHAUDIO_MODEL || 's3-pro'
    init.body = JSON.stringify(options.body)
  } else {
    url.searchParams.set('apikey', key)
  }
  active.set(name, (active.get(name) || 0) + 1)
  try {
    const res = await (options.fetchImpl || global.fetch)(url, init)
    if (!res.ok) {
      await res.body?.cancel().catch(() => {})
      throw failure(httpFailure(res.status))
    }
    const type = res.headers.get('content-type') || ''
    const buf = await readBounded(res, options.audio ? 8 * 1024 * 1024 : 2 * 1024 * 1024)
    let data
    if (options.audio) {
      const mp3 = buf.length >= 3 && (buf.subarray(0,3).toString() === 'ID3' || (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0))
      if (!mp3 || /html|json/i.test(type)) throw failure('bad')
      data = buf
    } else {
      try { data = JSON.parse(buf.toString('utf8')) } catch { throw failure('bad') }
      if (data == null || data.status === false || data.success === false || data.error) {
        const reason = String(data?.message || data?.error || '')
        throw failure(/quota|limit|credits/i.test(reason) ? 'quota' : /api.?key|unauthori[sz]|forbidden/i.test(reason) ? 'denied' : 'bad')
      }
    }
    return data
  } catch (e) {
    const err = e?.providerCode ? e : failure(/abort|timeout/i.test(e?.name || '') ? 'timeout' : 'unavailable')
    throw err
  } finally { active.set(name, Math.max(0, (active.get(name) || 1) - 1)) }
}
function answerText(data, depth = 0) {
  if (typeof data === 'string') return data.trim()
  if (!data || typeof data !== 'object' || depth > 5) return ''
  for (const k of ['result','answer','reply','response','text','content','results','data','output']) {
    const t = answerText(data[k], depth + 1)
    if (t) return t
  }
  const choice = data.choices?.[0]?.message?.content
  return typeof choice === 'string' ? choice.trim() : ''
}
function statusResult(name, result) { last.set(name, { result, timestamp: Date.now() }) }
async function attempt(name, getData) {
  try {
    const result = await getData()
    statusResult(name, 'OK')
    return result
  } catch (e) {
    statusResult(name, messages[e?.providerCode] || messages.bad)
    throw e
  }
}
async function ask(name, prompt, fetchImpl) {
  if (!['kyzz', 'aqua'].includes(name) || !prompt || prompt.length > 3500) throw failure('input')
  return attempt(name, async () => {
    const data = name === 'kyzz'
      ? await request(name, '/api/ai/deepai', { text: prompt, prompt: 'You are a helpful assistant. Respond in the requested language.', model: 'standard' }, { fetchImpl, timeoutMs: 30000 })
      : await request(name, '/api/glm47', { prompt }, { fetchImpl, timeoutMs: 45000 })
    const answer = safeText(answerText(data))
    if (!answer) throw failure('bad')
    return answer
  })
}
async function smartAsk(prompt, order = ['kyzz','aqua'], fetchImpl) {
  const configured = order.filter(keyOf)
  if (!configured.length) throw failure('missing')
  let err
  for (const name of configured) {
    try { return { provider: name, answer: await ask(name, prompt, fetchImpl) } }
    catch (e) { err = e; if (e.providerCode === 'input') throw e }
  }
  throw err || failure('bad')
}
async function country(query, fetchImpl) {
  return attempt('neoxr', async () => {
    const result = await request('neoxr','/api/country',{ q:query },{ fetchImpl })
    const d = result?.data
    if (!d || typeof d !== 'object' || Array.isArray(d)) throw failure('bad')
    if (!d.names?.common && !d.names?.official && !d.population && !d.capitals) throw failure('bad')
    const names = arr => Array.isArray(arr) ? arr.map(x => typeof x === 'string' ? x : x?.name).filter(Boolean).join(', ') : ''
    const currency = Array.isArray(d.currencies) ? d.currencies.map(x => x?.name && (x.name + (x.symbol ? ' (' + x.symbol + ')' : ''))).filter(Boolean).join(', ') : ''
    return safeText([
      '*' + (d.names?.common || query) + '*',
      'Capital: ' + (names(d.capitals) || '—'),
      'Population: ' + (typeof d.population === 'number' ? d.population.toLocaleString('en-US') : '—'),
      'Currency: ' + (currency || '—'),
      'Languages: ' + (names(d.languages) || '—'),
      'Time zones: ' + (names(d.timezones) || '—'),
    ].join('\n'), 2200)
  })
}
function pinterestLink(value) {
  try {
    const u = new URL(value)
    if (u.protocol !== 'https:' || u.username || u.password) return ''
    if (!/(^|\.)(pinterest\.com|pinimg\.com)$/.test(u.hostname)) return ''
    // Provider responses sometimes repeat authentication query params. Never relay them.
    for (const k of [...u.searchParams.keys()]) if (/key|token|secret|auth|password/i.test(k)) u.searchParams.delete(k)
    return safeText(u.toString(), 600)
  } catch { return '' }
}
async function pins(query, fetchImpl) {
  return attempt('cuki', async () => {
    const result = await request('cuki','/api/search/pinterest',{ query,type:'image' },{ fetchImpl })
    const list = result?.data?.results
    if (!Array.isArray(list)) throw failure('bad')
    const output = [], seen = new Set()
    for (const item of list) {
      const link = pinterestLink(item?.pin_url || item?.url || '') || pinterestLink(item?.image_url || '')
      if (!link || seen.has(link)) continue
      seen.add(link)
      output.push({ title: safeText(item.title || item.description || 'Pinterest image', 130), link })
      if (output.length >= 5) break
    }
    if (!output.length) throw failure('bad')
    return output
  })
}
async function tts(text, voice, fetchImpl) {
  if (!text || text.length > 1000) throw failure('input')
  const selected = voice || process.env.FISHAUDIO_VOICE_ID || ''
  if (selected && !/^[0-9a-f]{32}$/i.test(selected)) throw failure('input')
  const body = { text, format: 'mp3', ...(selected ? { reference_id: selected } : {}) }
  return attempt('fishaudio', () => request('fishaudio','/v1/tts',{}, { body, audio: true, fetchImpl }))
}
// Official Neoxr API collection lists GET /api/yts with q and apikey.
async function youtubeSearch(query,fetchImpl) {
  if (typeof query !== 'string' || !query.trim() || query.length > 150) throw failure('input')
  return attempt('neoxr',()=>request('neoxr','/api/yts',{q:query.trim()},{fetchImpl}))
}
function status() {
  return Object.entries(PROVIDERS).map(([id,p]) => ({
    id, name:p.name, configured: !!keyOf(id), last: last.get(id) || null
  }))
}
async function test(name, fetchImpl) {
  if (!Object.hasOwn(PROVIDERS,name)) throw failure('input')
  if (!keyOf(name)) return { name, result: messages.missing }
  if (name === 'fishaudio') return { name, result: 'Key loaded; use .astravoice to test synthesis (credits may be charged)' }
  try {
    if (name === 'kyzz' || name === 'aqua') await ask(name,'Reply with the single word OK.',fetchImpl)
    else if (name === 'neoxr') await country('Pakistan',fetchImpl)
    else await pins('mountain landscape',fetchImpl)
    return { name, result: 'OK — valid feature response' }
  } catch (err) { return { name, result: messages[err.providerCode] || messages.bad } }
}
function errorMessage(err) { return '❌ ' + (messages[err?.providerCode] || messages.bad) + '.' }
module.exports = { PROVIDERS, keyOf, redactProviderKeys, safeText, smartAsk, ask, pins, country, tts, youtubeSearch, status, test, errorMessage }
