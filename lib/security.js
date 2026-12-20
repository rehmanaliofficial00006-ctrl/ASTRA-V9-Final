// cr: Abdul MD
// lib/security.js — Centralized Security Module (Secret Redaction, URL/SSRF, Path, Prototype Pollution, Audit Logging)
'use strict'

const fs = require('fs')
const path = require('path')
const net = require('net')

const MAX_SECURITY_EVENTS = 200
const securityEvents = []
let logWriteChain = Promise.resolve()

// ---------- IPv4 & IPv6 Private/Reserved BlockList ----------
const blockedIps = new net.BlockList()
;[
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
  ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
  ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24],
  ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4]
].forEach(([addr, prefix]) => blockedIps.addSubnet(addr, prefix, 'ipv4'))

;[
  ['::', 96],             // IPv4-compatible IPv6 (includes :: and ::1)
  ['::ffff:0:0:0', 96],   // IPv4-translated SIIT
  ['64:ff9b::', 96],      // NAT64 well-known prefix
  ['64:ff9b:1::', 48],    // NAT64 local-use prefix
  ['100::', 64],          // Discard-only
  ['2001::', 32],         // Teredo tunneling
  ['2001:db8::', 32],     // Documentation
  ['2002::', 16],         // 6to4 tunneling
  ['fc00::', 7],          // Unique local IPv6
  ['fe80::', 10],         // Link-local IPv6
  ['fec0::', 10],         // Deprecated site-local IPv6
  ['ff00::', 8]           // Multicast IPv6
].forEach(([addr, prefix]) => blockedIps.addSubnet(addr, prefix, 'ipv6'))

const BLOCKED_PORTS = new Set([
  0, 21, 22, 23, 25, 53, 110, 111, 135, 137, 138, 139, 143, 445,
  465, 587, 993, 995, 1433, 1521, 2049, 2375, 2376, 3306, 3389,
  5432, 5900, 6379, 8086, 9200, 11211, 27017
])

const DANGEROUS_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

const WA_SENSITIVE_KEYS = new Set([
  'noiseKey', 'signedIdentityKey', 'signedPreKey', 'advSecretKey',
  'signalIdentities', 'encKey', 'macKey', 'pairingCode', 'creds',
  'private', 'secret', 'password', 'passwd', 'apiKey', 'apikey',
  'token', 'accessToken', 'refreshToken', 'sessionSecret'
])

// ---------- 1. Secret Protection ----------
function collectEnvSecrets() {
  const secrets = []
  const env = process.env || {}
  for (const [k, v] of Object.entries(env)) {
    if (!v || typeof v !== 'string') continue
    if (!/(KEY|TOKEN|SECRET|PASSWORD|PASSWD|COOKIE|AUTH|PRIVATE|CREDENTIAL|TELEGRAM_API_HASH)/i.test(k)) continue
    // Split comma/newline separated multi-keys (e.g. ABDUL_API_KEY, GEMINI_API_KEY)
    const parts = v.split(/[,\r\n]+/).map((s) => s.trim()).filter((s) => s.length >= 6)
    for (const p of parts) secrets.push(p)
  }
  // Sort longest first so partial substrings don't break longer secret matches
  return [...new Set(secrets)].sort((a, b) => b.length - a.length)
}

function redactString(raw) {
  let s = String(raw ?? '')
  if (!s) return s

  // Bearer & Basic auth headers
  s = s.replace(/\b(Bearer)\s+[A-Za-z0-9._~+/=-]{6,}/gi, '$1 [REDACTED]')
  s = s.replace(/\b(Basic)\s+[A-Za-z0-9+/=]{6,}/gi, '$1 [REDACTED]')

  // Common provider API keys & JWTs
  s = s.replace(/\bAIza[0-9A-Za-z_-]{20,}\b/g, '[REDACTED_API_KEY]')
  s = s.replace(/\bsk-[A-Za-z0-9_-]{16,}\b/g, '[REDACTED_API_KEY]')
  s = s.replace(/\bgsk_[A-Za-z0-9_-]{16,}\b/g, '[REDACTED_API_KEY]')
  s = s.replace(/\bgh[pousr]_[A-Za-z0-9]{20,}\b/g, '[REDACTED_TOKEN]')
  s = s.replace(/\bgithub_pat_[A-Za-z0-9_]{20,}\b/g, '[REDACTED_TOKEN]')
  s = s.replace(/\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g, '[REDACTED_TOKEN]')
  s = s.replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, '[REDACTED_JWT]')

  // Key=value / JSON-style secret assignments
  s = s.replace(
    /((?:["']?(?:x-api-key|api[_-]?key|apikey|token|secret|password|passwd|auth[_-]?token|access[_-]?token|refresh[_-]?token|advSecretKey|noiseKey|signedIdentityKey|signedPreKey|session[_-]?id|abdul_admin_sid|cookie|set-cookie)["']?\s*[:=]\s*["']?))([^\s"',;&}]{4,})/gi,
    '$1[REDACTED]'
  )
  // URL query parameter secrets (?key=..., &token=...)
  s = s.replace(/([?&](?:key|apikey|api_key|token|secret|password|auth|access_token)=)([^&\s]+)/gi, '$1[REDACTED]')

  // Configured environment secrets
  for (const sec of collectEnvSecrets()) {
    if (s.includes(sec)) {
      s = s.split(sec).join('[REDACTED]')
    }
  }
  return s
}

function redactValue(val, depth = 0, seen = new WeakSet()) {
  if (val === null || val === undefined) return val
  if (typeof val === 'string') return redactString(val)
  if (typeof val !== 'object') return val
  if (val instanceof Error) {
    return {
      name: val.name,
      message: redactString(val.message),
      ...(val.code ? { code: val.code } : {})
    }
  }
  if (Buffer.isBuffer(val)) return `[Buffer ${val.length} bytes]`
  if (depth > 8 || seen.has(val)) return '[Truncated]'
  seen.add(val)

  if (Array.isArray(val)) {
    return val.map((item) => redactValue(item, depth + 1, seen))
  }

  const out = {}
  for (const k of Object.keys(val)) {
    if (DANGEROUS_OBJECT_KEYS.has(k)) continue
    if (WA_SENSITIVE_KEYS.has(k) || /(password|passwd|secret|token|apikey|api_key|cookie|credential)/i.test(k)) {
      out[k] = '[REDACTED]'
    } else {
      out[k] = redactValue(val[k], depth + 1, seen)
    }
  }
  return out
}

function redactSecrets(input) {
  if (typeof input === 'string' || input === null || input === undefined) {
    return redactString(input ?? '')
  }
  if (typeof input === 'object') {
    return redactValue(input)
  }
  return redactString(String(input))
}

// ---------- 2. URL & IP Security ----------
function expandIPv6(ip) {
  let addr = String(ip || '').toLowerCase()
  const lastColon = addr.lastIndexOf(':')
  if (lastColon !== -1 && addr.slice(lastColon + 1).includes('.')) {
    const v4 = addr.slice(lastColon + 1).split('.').map(Number)
    if (v4.length !== 4 || v4.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null
    const hi = ((v4[0] << 8) | v4[1]).toString(16)
    const lo = ((v4[2] << 8) | v4[3]).toString(16)
    addr = addr.slice(0, lastColon + 1) + hi + ':' + lo
  }
  const halves = addr.split('::')
  if (halves.length > 2) return null
  const left = halves[0] ? halves[0].split(':') : []
  const right = halves.length === 2 && halves[1] ? halves[1].split(':') : []
  const fill = 8 - (left.length + right.length)
  if ((halves.length === 1 && fill !== 0) || fill < 0) return null
  const parts = [...left, ...Array(fill).fill('0'), ...right]
  if (parts.length !== 8) return null
  const nums = parts.map((p) => parseInt(p, 16))
  if (nums.some((n) => Number.isNaN(n) || n < 0 || n > 0xffff)) return null
  return nums
}

function isPrivateIp(raw) {
  const ip = String(raw || '').trim().replace(/^\[|\]$/g, '').split('%')[0]
  if (!ip) return true
  const fam = net.isIP(ip)
  if (fam === 4) {
    return blockedIps.check(ip, 'ipv4')
  }
  if (fam === 6) {
    if (blockedIps.check(ip, 'ipv6')) return true
    const g = expandIPv6(ip)
    if (!g) return true
    if (g[0] === 0x2002) return true // 6to4
    if (g[0] === 0 && g[1] === 0 && g[2] === 0 && g[3] === 0 && g[4] === 0 && g[5] === 0) return true // ::/96
    if (g[0] === 0 && g[1] === 0 && g[2] === 0 && g[3] === 0 && g[4] === 0 && g[5] === 0xffff) {
      const v4 = `${g[6] >> 8}.${g[6] & 0xff}.${g[7] >> 8}.${g[7] & 0xff}`
      return blockedIps.check(v4, 'ipv4')
    }
    return false
  }
  return true
}

function validateUrl(raw, options = {}) {
  const {
    allowInternal = false,
    allowCustomPorts = true,
    allowedPorts = null
  } = options

  const str = String(raw ?? '').trim()
  if (!str || /[\x00-\x1f\x7f\s]/.test(str)) {
    return { ok: false, reason: 'Malformed URL or control characters' }
  }

  let u
  try {
    u = new URL(str)
  } catch {
    return { ok: false, reason: 'Malformed URL' }
  }

  if (u.protocol !== 'http:' && u.protocol !== 'https:') {
    return { ok: false, reason: `Unsafe protocol: ${u.protocol}` }
  }
  if (u.username || u.password) {
    return { ok: false, reason: 'URL credentials are not allowed' }
  }

  const host = u.hostname.replace(/^\[|\]$/g, '').split('%')[0].toLowerCase().replace(/\.$/, '')
  if (!host) {
    return { ok: false, reason: 'Empty hostname' }
  }

  const port = u.port ? Number(u.port) : (u.protocol === 'https:' ? 443 : 80)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return { ok: false, reason: 'Invalid port' }
  }
  if (Array.isArray(allowedPorts) && allowedPorts.length > 0) {
    if (!allowedPorts.includes(port)) {
      return { ok: false, reason: `Port ${port} is not in allowedPorts` }
    }
  } else if (!allowCustomPorts && port !== 80 && port !== 443) {
    return { ok: false, reason: `Non-standard port ${port} rejected` }
  } else if (BLOCKED_PORTS.has(port) && !allowInternal) {
    return { ok: false, reason: `Unsafe port ${port} blocked` }
  }

  if (!allowInternal) {
    if (
      host === 'localhost' ||
      host.endsWith('.localhost') ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.endsWith('.localdomain') ||
      host.endsWith('.lan') ||
      host.endsWith('.home') ||
      host.endsWith('.arpa') ||
      (!net.isIP(host) && !host.includes('.'))
    ) {
      return { ok: false, reason: `Internal hostname blocked: ${host}` }
    }
    if (net.isIP(host) && isPrivateIp(host)) {
      return { ok: false, reason: `Private/reserved IP blocked: ${host}` }
    }
  }

  return { ok: true, url: u, host, port }
}

function isSafeUrl(raw, options = {}) {
  return validateUrl(raw, options).ok
}

// ---------- 3. Path Security ----------
function normalizeForCompare(p) {
  const resolved = path.resolve(p)
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved
}

function isInsideBase(baseResolved, targetResolved) {
  const b = normalizeForCompare(baseResolved)
  const t = normalizeForCompare(targetResolved)
  if (t === b) return true
  const sep = path.sep
  const bWithSep = b.endsWith(sep) ? b : b + sep
  return t.startsWith(bWithSep)
}

function resolveWithDeepestRealpath(targetPath) {
  const resolved = path.resolve(targetPath)
  const missingParts = []
  let cur = resolved
  while (!fs.existsSync(cur)) {
    const parent = path.dirname(cur)
    if (parent === cur) break
    missingParts.unshift(path.basename(cur))
    cur = parent
  }
  const realBase = fs.existsSync(cur) ? fs.realpathSync(cur) : cur
  return missingParts.length ? path.join(realBase, ...missingParts) : realBase
}

function safePath(baseDir, targetPath, options = {}) {
  const { allowBase = true } = options
  if (typeof baseDir !== 'string' || !baseDir.trim()) {
    throw new Error('safePath: baseDir is required')
  }
  if (typeof targetPath !== 'string') {
    throw new Error('safePath: targetPath must be a string')
  }
  if (targetPath.includes('\0') || baseDir.includes('\0')) {
    throw new Error('safePath: null byte detected')
  }

  // Treat Windows separators as separators on every OS
  if (path.sep === '/') targetPath = targetPath.replace(/\\/g, '/')

  const baseAbs = path.resolve(baseDir)
  const baseReal = fs.existsSync(baseAbs) ? fs.realpathSync(baseAbs) : baseAbs

  // Strip leading slashes/drive-relative tricks if relative, or resolve directly if inside base
  const candidate = path.isAbsolute(targetPath)
    ? path.resolve(targetPath)
    : path.resolve(baseAbs, targetPath)

  if (!isInsideBase(baseAbs, candidate)) {
    throw new Error(`Path traversal blocked: ${targetPath}`)
  }

  const candidateReal = resolveWithDeepestRealpath(candidate)
  if (!isInsideBase(baseReal, candidateReal)) {
    throw new Error(`Symlink traversal blocked: ${targetPath}`)
  }

  if (!allowBase && normalizeForCompare(candidateReal) === normalizeForCompare(baseReal)) {
    throw new Error('safePath: target cannot be base directory itself')
  }

  return candidateReal
}

// ---------- 4. Object Security (Prototype Pollution Protection) ----------
function sanitizeObject(obj, options = {}) {
  const { maxDepth = 32, stripDangerous = true } = options

  function clean(val, depth, seen) {
    if (val === null || val === undefined || typeof val !== 'object') return val
    if (depth > maxDepth) throw new Error('sanitizeObject: max depth exceeded')
    if (seen.has(val)) throw new Error('sanitizeObject: circular reference detected')
    seen.add(val)

    if (Array.isArray(val)) {
      const arr = val.map((item) => clean(item, depth + 1, seen))
      seen.delete(val)
      return arr
    }

    const out = {}
    for (const key of Object.keys(val)) {
      if (DANGEROUS_OBJECT_KEYS.has(key)) {
        if (!stripDangerous) throw new Error(`Dangerous object property rejected: ${key}`)
        continue
      }
      out[key] = clean(val[key], depth + 1, seen)
    }
    seen.delete(val)
    return out
  }

  return clean(obj, 0, new WeakSet())
}

// ---------- 5. Asynchronous Bounded Security Event Logging ----------
function resolveSecurityLogFile() {
  try {
    const { resolveDataPath } = require('./atomic')
    return resolveDataPath('logs', 'security.log')
  } catch {
    return path.join(__dirname, '..', 'logs', 'security.log')
  }
}

function logSecurityEvent(type, details = {}, severity = 'warn') {
  const event = {
    ts: new Date().toISOString(),
    type: String(type || 'SECURITY_EVENT').slice(0, 64),
    severity: String(severity || 'warn').slice(0, 16),
    details: redactSecrets(sanitizeObject(details && typeof details === 'object' ? details : { message: String(details ?? '') }))
  }

  securityEvents.push(event)
  while (securityEvents.length > MAX_SECURITY_EVENTS) {
    securityEvents.shift()
  }

  const logFile = resolveSecurityLogFile()
  const line = JSON.stringify(event) + '\n'
  logWriteChain = logWriteChain
    .then(async () => {
      await fs.promises.mkdir(path.dirname(logFile), { recursive: true })
      await fs.promises.appendFile(logFile, line, 'utf8')
    })
    .catch(() => {})

  return event
}

function getSecurityEvents(limit = 50, filter = {}) {
  const max = Math.max(1, Math.min(MAX_SECURITY_EVENTS, Number(limit) || 50))
  let list = securityEvents.slice()
  if (filter && filter.type) list = list.filter((e) => e.type === filter.type)
  if (filter && filter.severity) list = list.filter((e) => e.severity === filter.severity)
  return list.slice(-max)
}

function clearSecurityEvents() {
  securityEvents.length = 0
}

module.exports = {
  redactSecrets,
  isPrivateIp,
  isSafeUrl,
  validateUrl,
  safePath,
  sanitizeObject,
  logSecurityEvent,
  getSecurityEvents,
  clearSecurityEvents,
  DANGEROUS_OBJECT_KEYS,
  BLOCKED_PORTS
}
