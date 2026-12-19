// cr: Abdul MD
// lib/safefetch.js — SSRF-hardened HTTP client with DNS pinning, redirect validation, timeout & size caps
'use strict'

const http = require('http')
const https = require('https')
const dns = require('dns').promises
const net = require('net')
const zlib = require('zlib')
const axios = require('axios')
const security = require('./security')

const DEFAULT_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36'
const DEFAULT_MAX_BYTES = 25 * 1024 * 1024
const DEFAULT_MAX_REDIRECTS = 5
const poolOptions={keepAlive:true,maxSockets:6,maxTotalSockets:32,maxFreeSockets:2,timeout:30000}
const pools=[new http.Agent(poolOptions),new https.Agent(poolOptions)]

function clampTimeout(ms) {
  const n = Number(ms)
  if (!Number.isFinite(n) || n <= 0) return 20000
  return Math.max(500, Math.min(60000, Math.round(n)))
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

function isTrustedConfiguredOrigin(urlObj) {
  const abdulBase = String(process.env.ABDUL_API_URL || '').trim().replace(/\/+$/, '')
  const abdulKey = String(process.env.ABDUL_API_KEY || '').trim()
  if (!abdulBase || !abdulKey) return false
  try {
    const baseObj = new URL(abdulBase)
    return baseObj.origin === urlObj.origin
  } catch {
    return false
  }
}

async function resolveAndValidateTarget(rawUrl, options = {}) {
  const lookupFn = typeof options.dnsLookup === 'function' ? options.dnsLookup : (host) => dns.lookup(host, { all: true })

  let u
  try {
    u = new URL(String(rawUrl))
  } catch {
    security.logSecurityEvent('SSRF_BLOCKED', { url: String(rawUrl), reason: 'Malformed URL' })
    throw new Error('SSRF blocked: Malformed URL')
  }

  const trustedInternal = isTrustedConfiguredOrigin(u) || options.allowTrustedInternal === true
  const check = security.validateUrl(rawUrl, {
    allowInternal: trustedInternal,
    allowCustomPorts: true
  })
  if (!check.ok) {
    security.logSecurityEvent('SSRF_BLOCKED', { url: String(rawUrl), reason: check.reason })
    throw new Error(`SSRF blocked: ${check.reason}`)
  }

  const host = check.host
  if (net.isIP(host)) {
    if (!trustedInternal && security.isPrivateIp(host)) {
      security.logSecurityEvent('SSRF_BLOCKED', { url: String(rawUrl), ip: host, reason: 'Private IP literal' })
      throw new Error(`SSRF blocked: Private/reserved IP ${host}`)
    }
    return {
      urlObj: u,
      pinnedIp: host,
      family: net.isIP(host),
      trustedInternal
    }
  }

  let addrs
  try {
    addrs = await lookupFn(host)
  } catch (err) {
    throw new Error(`DNS lookup failed for ${host}: ${err.message}`)
  }

  const list = Array.isArray(addrs) ? addrs : (addrs ? [addrs] : [])
  const normalized = list
    .map((entry) => (typeof entry === 'string' ? { address: entry, family: net.isIP(entry) } : entry))
    .filter((entry) => entry && entry.address && net.isIP(entry.address))

  if (!normalized.length) {
    security.logSecurityEvent('SSRF_BLOCKED', { url: String(rawUrl), host, reason: 'Empty DNS result' })
    throw new Error(`SSRF blocked: DNS returned no valid addresses for ${host}`)
  }

  if (!trustedInternal) {
    for (const a of normalized) {
      if (security.isPrivateIp(a.address)) {
        security.logSecurityEvent('SSRF_BLOCKED', {
          url: String(rawUrl),
          host,
          ip: a.address,
          reason: 'DNS resolved to private/reserved IP'
        })
        throw new Error(`SSRF blocked: ${host} resolved to private/reserved IP ${a.address}`)
      }
    }
  }

  // Prefer IPv4 first to avoid broken IPv6 routes on some hosts, while pinning exact validated IP
  const chosen = normalized.find((a) => net.isIP(a.address) === 4) || normalized[0]
  return {
    urlObj: u,
    pinnedIp: chosen.address,
    family: net.isIP(chosen.address),
    trustedInternal
  }
}

function makeHeadersWrapper(rawHeaders) {
  const map = new Map()
  for (const [k, v] of Object.entries(rawHeaders || {})) {
    map.set(k.toLowerCase(), Array.isArray(v) ? v.join(', ') : String(v))
  }
  return {
    get(name) {
      return map.get(String(name || '').toLowerCase()) ?? null
    },
    has(name) {
      return map.has(String(name || '').toLowerCase())
    },
    entries() {
      return map.entries()
    },
    forEach(cb) {
      for (const [k, v] of map.entries()) cb(v, k, this)
    }
  }
}

function decodeBodyStream(res) {
  const enc = String(res.headers['content-encoding'] || '').toLowerCase().trim()
  if (enc === 'gzip') return res.pipe(zlib.createGunzip())
  if (enc === 'deflate') return res.pipe(zlib.createInflate())
  if (enc === 'br' && typeof zlib.createBrotliDecompress === 'function') return res.pipe(zlib.createBrotliDecompress())
  return res
}

function executePinnedRequest(target, { method, headers, body, timeoutMs, maxBytes, httpModule, httpsModule, output, progress }) {
  return new Promise((resolve, reject) => {
    const { urlObj, pinnedIp, family } = target
    const isHttps = urlObj.protocol === 'https:'
    const mod = isHttps ? (httpsModule || https) : (httpModule || http)

    const pinnedLookup = (_hostname, opts, cb) => {
      if (typeof opts === 'function') {
        cb = opts
        opts = {}
      }
      if (opts && opts.all) {
        return cb(null, [{ address: pinnedIp, family }])
      }
      return cb(null, pinnedIp, family)
    }

    const reqOpts = {
      protocol: urlObj.protocol,
      hostname: urlObj.hostname,
      port: urlObj.port ? Number(urlObj.port) : (isHttps ? 443 : 80),
      path: `${urlObj.pathname}${urlObj.search}`,
      method,
      headers,
      lookup: pinnedLookup,
      agent: pools[Number(isHttps)],
      servername: isHttps ? urlObj.hostname : undefined,
      rejectUnauthorized: true,
      timeout: timeoutMs
    }

    let settled = false
    const fail = (err) => {
      if (settled) return
      settled = true
      reject(err)
    }

    const req = mod.request(reqOpts, (res) => {
      const status = res.statusCode || 0
      const headersObj = makeHeadersWrapper(res.headers)

      // Do not buffer redirect bodies
      if (status >= 300 && status < 400 && headersObj.get('location')) {
        res.resume()
        if (settled) return
        settled = true
        return resolve({
          status,
          ok: false,
          url: urlObj.href,
          headers: headersObj,
          pinnedIp,
          isRedirect: true,
          location: headersObj.get('location'),
          arrayBuffer: async () => new ArrayBuffer(0),
          text: async () => '',
          json: async () => ({})
        })
      }

      const contentLen = Number(headersObj.get('content-length') || 0)
      if (Number.isFinite(contentLen) && contentLen > maxBytes) {
        res.destroy()
        return fail(new Error(`Response size ${contentLen} exceeds maxBytes (${maxBytes})`))
      }

      const stream = decodeBodyStream(res)
      if(output && status>=200 && status<300){
        const {Transform}=require('node:stream')
        const {pipeline}=require('node:stream/promises')
        let bytes=0
        const meter=new Transform({transform(chunk,enc,next){
          bytes+=chunk.length
          if(bytes>maxBytes)return next(new Error('Response size exceeded maxBytes'))
          progress?.(bytes,contentLen)
          next(null,chunk)
        }})
        res.on('error',e=>stream.destroy(e))
        pipeline(stream,meter,require('node:fs').createWriteStream(output,{flags:'wx',mode:0o600}))
          .then(()=>{if(!settled){settled=true;resolve({status,ok:true,headers:headersObj,bytes})}})
          .catch(e=>{res.destroy();fail(e)})
        return
      }
      const chunks = []
      let total = 0

      stream.on('data', (chunk) => {
        total += chunk.length
        if (total > maxBytes) {
          res.destroy()
          stream.destroy()
          fail(new Error(`Response size exceeded maxBytes (${maxBytes})`))
          return
        }
        chunks.push(chunk)
      })

      stream.on('end', () => {
        if (settled) return
        settled = true
        const buf = Buffer.concat(chunks)
        resolve({
          status,
          ok: status >= 200 && status < 300,
          url: urlObj.href,
          headers: headersObj,
          pinnedIp,
          isRedirect: false,
          buffer: buf,
          arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength),
          text: async () => buf.toString('utf8'),
          json: async () => JSON.parse(buf.toString('utf8'))
        })
      })

      stream.on('error', (err) => fail(err))
      res.on('error', (err) => fail(err))
    })

    req.on('timeout', () => {
      req.destroy(new Error(`Request timeout after ${timeoutMs}ms`))
    })
    req.on('error', (err) => fail(err))

    if (body !== undefined && body !== null) {
      if (Buffer.isBuffer(body) || typeof body === 'string') {
        req.write(body)
      } else {
        req.write(String(body))
      }
    }
    req.end()
  })
}

async function performValidatedRequest(initialUrl, options = {}) {
  const {
    timeout = 20000,
    headers = {},
    method = 'GET',
    body,
    maxBytes = DEFAULT_MAX_BYTES,
    maxRedirects = DEFAULT_MAX_REDIRECTS,
    dnsLookup,
    allowTrustedInternal = false,
    httpModule,
    httpsModule, output, progress
  } = options

  const timeoutMs = clampTimeout(timeout)
  let currentUrl = String(initialUrl)
  let currentMethod = String(method || 'GET').toUpperCase()
  let currentBody = body
  let currentHeaders = { 'User-Agent': DEFAULT_UA, 'Accept-Encoding': 'gzip, deflate, br', ...headers }

  const abdulBase = String(process.env.ABDUL_API_URL || '').trim().replace(/\/+$/, '')
  const abdulKey = String(process.env.ABDUL_API_KEY || '').trim()
  if (abdulBase && abdulKey && new URL(currentUrl).origin===new URL(abdulBase).origin && currentUrl.startsWith(abdulBase) && !currentHeaders['x-api-key']) {
    currentHeaders['x-api-key'] = abdulKey
  }

  for (let hop = 0; hop <= maxRedirects; hop++) {
    const target = await resolveAndValidateTarget(currentUrl, { dnsLookup, allowTrustedInternal })
    const res = await executePinnedRequest(target, {
      method: currentMethod,
      headers: currentHeaders,
      body: currentBody,
      timeoutMs,
      maxBytes,
      httpModule,
      httpsModule, output, progress
    })

    if (res.isRedirect && res.location) {
      if (hop >= maxRedirects) {
        throw new Error(`Too many redirects (>${maxRedirects})`)
      }
      const nextUrlObj = new URL(res.location, currentUrl)
      if (nextUrlObj.origin !== target.urlObj.origin) {
        const sanitized = {}
        for (const [k, v] of Object.entries(currentHeaders)) {
          if (!/^(authorization|x-api-key|cookie)$/i.test(k)) sanitized[k] = v
        }
        currentHeaders = sanitized
      }
      if (res.status === 301 || res.status === 302 || res.status === 303) {
        if (currentMethod !== 'GET' && currentMethod !== 'HEAD') {
          currentMethod = 'GET'
          currentBody = undefined
        }
      }
      currentUrl = nextUrlObj.href
      continue
    }

    return res
  }

  throw new Error(`Too many redirects (>${maxRedirects})`)
}

async function safeFetch(url, options = {}) {
  return require('./v9').request(() => performValidatedRequest(url, options), options)
}

async function fetchJson(url, options = {}) {
  const res = await safeFetch(url, {
    ...options,
    headers: { Accept: 'application/json, text/plain, */*', ...(options.headers || {}) }
  })
  const text = await res.text()
  let json = null
  try {
    json = JSON.parse(text)
  } catch {
    throw new Error(`HTTP ${res.status}: invalid JSON response`)
  }
  if (!res.ok) {
    const msg = json?.error || json?.message || `HTTP ${res.status}`
    throw new Error(msg)
  }
  return json
}

async function fetchBuffer(url, options = {}) {
  const res = await safeFetch(url, options)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const ab = res.buffer || await res.arrayBuffer()
  return {
    buffer: Buffer.isBuffer(ab)?ab:Buffer.from(ab),
    contentType: String(res.headers.get('content-type') || 'application/octet-stream'),
    status: res.status
  }
}

async function fetchFromProviders(providers = [], options = {}) {
  const {
    timeout = 20000,
    retries = 1,
    validate = (d) => d && d.status !== false,
    abdulEndpoint = '',
    abdulQuery = ''
  } = options

  const errors = []

  if (abdulEndpoint && process.env.ABDUL_API_URL) {
    try {
      const abdulapi = require('./abdulapi.js')
      const r = await abdulapi.fetchMeta(abdulEndpoint, { timeout: clampTimeout(timeout), query: abdulQuery })
      if (r.ok && r.data && validate(r.data)) {
        return { data: r.data, provider: 'abdulapi', url: abdulEndpoint }
      }
      if (r.data?.error) errors.push(`abdulapi: ${r.data.error}`)
    } catch (e) {
      errors.push(`abdulapi: ${e.message}`)
    }
  }

  for (const item of providers) {
    const name = typeof item === 'object' && item?.name ? item.name : (typeof item === 'string' ? (() => { try { return new URL(item).hostname } catch { return 'provider' } })() : 'custom')
    try {
      let data
      if (typeof item === 'function') {
        data = await item({ safeFetch, fetchJson, fetchBuffer, timeout: clampTimeout(timeout) })
      } else {
        const u = typeof item === 'string' ? item : item?.url
        if (!u) continue
        data = await fetchJson(u, { timeout, retries, headers: item?.headers })
        if (typeof item?.extract === 'function') data = item.extract(data)
      }
      if (validate(data)) {
        return { data, provider: name, url: typeof item === 'string' ? item : item?.url || '' }
      }
      errors.push(`${name}: invalid/empty response`)
    } catch (e) {
      errors.push(`${name}: ${e.message}`)
    }
  }

  throw new Error(errors.length ? errors.join(' | ') : 'All providers failed')
}

async function askAbdulAI(prompt, { endpoint = 'gpt', system = '', model = '', timeout = 25000 } = {}) {
  if (!String(process.env.ABDUL_API_URL || '').trim()) return null
  try {
    const abdulapi = require('./abdulapi.js')
    const params = new URLSearchParams()
    params.set('text', String(prompt || ''))
    if (system) params.set('system', system)
    if (model) params.set('model', model)
    const r = await abdulapi.fetchMeta(endpoint, {
      timeout: clampTimeout(timeout),
      query: params.toString()
    })
    if (!r.ok || !r.data) return null
    const res = r.data.result ?? r.data.data ?? r.data
    const ans = typeof res === 'string' ? res : (res?.answer || res?.text || res?.result || '')
    return String(ans || '').trim() || null
  } catch {
    return null
  }
}

async function askAIWithFallback(prompt, { system = '', model = '', timeout = 25000, maxTokens = 800 } = {}) {
  const fromApi = await askAbdulAI(prompt, { endpoint: 'aichat', system, model, timeout })
  if (fromApi) return { ok: true, text: fromApi, provider: 'abdulapi' }

  const splitKeys = (raw) => String(raw || '').split(/[,\r\n]+/).map((s) => s.trim()).filter(Boolean)
  const tMs = clampTimeout(timeout)

  for (const gemKey of splitKeys(process.env.GEMINI_API_KEY)) {
    try {
      const m = model || process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'
      const r = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent?key=${encodeURIComponent(gemKey)}`,
        {
          ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
          contents: [{ parts: [{ text: String(prompt || '') }] }],
          generationConfig: { maxOutputTokens: maxTokens }
        },
        { timeout: tMs }
      )
      const txt = (r.data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim()
      if (txt) return { ok: true, text: txt, provider: 'gemini' }
    } catch {}
  }

  for (const groqKey of splitKeys(process.env.GROQ_API_KEY)) {
    try {
      const m = model || process.env.GROQ_MODEL || process.env.GPT_MODEL || 'llama-3.3-70b-versatile'
      const messages = system ? [{ role: 'system', content: system }, { role: 'user', content: String(prompt || '') }] : [{ role: 'user', content: String(prompt || '') }]
      const r = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        { model: m, messages, max_tokens: maxTokens },
        { headers: { Authorization: 'Bearer ' + groqKey }, timeout: tMs }
      )
      const txt = String(r.data?.choices?.[0]?.message?.content || '').trim()
      if (txt) return { ok: true, text: txt, provider: 'groq' }
    } catch {}
  }

  for (const orKey of splitKeys(process.env.OPENROUTER_API_KEY)) {
    try {
      const m = model || process.env.OPENROUTER_MODEL || 'openrouter/auto'
      const messages = system ? [{ role: 'system', content: system }, { role: 'user', content: String(prompt || '') }] : [{ role: 'user', content: String(prompt || '') }]
      const r = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        { model: m, messages, max_tokens: maxTokens },
        { headers: { Authorization: 'Bearer ' + orKey }, timeout: tMs }
      )
      const txt = String(r.data?.choices?.[0]?.message?.content || '').trim()
      if (txt) return { ok: true, text: txt, provider: 'openrouter' }
    } catch {}
  }

  return { ok: false, text: '', provider: '' }
}

module.exports = {
  DEFAULT_UA,
  DEFAULT_MAX_BYTES,
  DEFAULT_MAX_REDIRECTS,
  clampTimeout,
  resolveAndValidateTarget,
  safeFetch,
  fetchJson,
  fetchBuffer,
  fetchFromProviders,
  askAbdulAI,
  askAIWithFallback
}
