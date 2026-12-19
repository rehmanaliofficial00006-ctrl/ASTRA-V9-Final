'use strict'

const assert = require('assert')
const fs = require('fs')
const os = require('os')
const path = require('path')
const { EventEmitter } = require('events')

const tmpDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'abdulmd-sec-test-'))
process.env.DATA_DIR = tmpDataDir
process.env.OWNER_NUMBER = '923001112223'
process.env.OWNER_MENU_PASSWORD = 'TestAdminPassword#2026'

const security = require('../lib/security.js')
const safefetch = require('../lib/safefetch.js')
const backup = require('../lib/backup.js')
const webadmin = require('../lib/webadmin.js')

function makeMockHttpModule(handler) {
  return {
    request(opts, cb) {
      const req = new EventEmitter()
      req.destroyed = false
      req.destroy = (err) => {
        req.destroyed = true
        if (err) process.nextTick(() => req.emit('error', err))
      }
      req.write = () => {}
      req.end = () => {
        // Invoke pinned lookup as Node's net.Socket would
        if (typeof opts.lookup === 'function') {
          opts.lookup(opts.hostname, { all: false }, (err, ip, family) => {
            if (err) return req.emit('error', err)
            const res = new EventEmitter()
            res.headers = {}
            res.statusCode = 200
            res.resume = () => {}
            res.destroy = () => {}
            handler({ opts, ip, family, req, res })
            process.nextTick(() => {
              cb(res)
              if (res._body !== undefined) {
                res.emit('data', Buffer.from(res._body))
              }
              res.emit('end')
            })
          })
        }
      }
      return req
    }
  }
}

async function run() {
  security.clearSecurityEvents()

  // 1. Secret redaction
  process.env.GEMINI_API_KEY = 'AIzaSyFakeTestSecretKeyValue123456'
  process.env.ABDUL_API_KEY = 'abdul-super-secret-key-998877'
  const rawLog = [
    'Authorization: Bearer my-secret-bearer-token-12345',
    'x-api-key: abdul-super-secret-key-998877',
    'https://api.example.com?key=AIzaSyFakeTestSecretKeyValue123456',
    'sk-proj-abcdefghijklmnop123456',
    'gsk_abcdefghijklmnop123456',
    'ghp_abcdefghijklmnopqrstuvwxyz1234',
    'jwt=eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTYifQ.signaturepart12345'
  ].join(' | ')
  const redacted = security.redactSecrets(rawLog)
  assert.ok(!redacted.includes('my-secret-bearer-token-12345'), 'Bearer token leaked')
  assert.ok(!redacted.includes('abdul-super-secret-key-998877'), 'ABDUL_API_KEY leaked')
  assert.ok(!redacted.includes('AIzaSyFakeTestSecretKeyValue123456'), 'GEMINI_API_KEY leaked')
  assert.ok(!redacted.includes('sk-proj-abcdefghijklmnop123456'), 'OpenAI key leaked')
  assert.ok(!redacted.includes('gsk_abcdefghijklmnop123456'), 'Groq key leaked')
  assert.ok(!redacted.includes('ghp_abcdefghijklmnopqrstuvwxyz1234'), 'GitHub token leaked')
  assert.ok(!redacted.includes('signaturepart12345'), 'JWT leaked')

  const waCreds = {
    me: { id: '923001112223@s.whatsapp.net', name: 'Abdul MD' },
    noiseKey: { private: 'secret-noise', public: 'pub' },
    signedIdentityKey: 'secret-identity',
    advSecretKey: 'secret-adv-key'
  }
  const redactedCreds = security.redactSecrets(waCreds)
  assert.strictEqual(redactedCreds.noiseKey, '[REDACTED]')
  assert.strictEqual(redactedCreds.signedIdentityKey, '[REDACTED]')
  assert.strictEqual(redactedCreds.advSecretKey, '[REDACTED]')
  assert.strictEqual(waCreds.advSecretKey, 'secret-adv-key', 'Must not mutate original object')

  // 2. URL validation & IPv4 / IPv6 protection
  const privateIps = [
    '127.0.0.1', '10.0.0.1', '172.16.0.5', '192.168.1.1', '169.254.169.254', '0.0.0.0',
    '::1', '::', '::ffff:127.0.0.1', 'fe80::1', 'fc00::1', 'fd12:3456::1', '2002:7f00:1::'
  ]
  for (const ip of privateIps) {
    assert.strictEqual(security.isPrivateIp(ip), true, `Expected private IP: ${ip}`)
  }
  assert.strictEqual(security.isPrivateIp('8.8.8.8'), false)
  assert.strictEqual(security.isPrivateIp('2606:4700:4700::1111'), false)

  const unsafeUrls = [
    'http://localhost/admin',
    'http://api.localhost/secret',
    'http://127.0.0.1:8080/status',
    'http://169.254.169.254/latest/meta-data/',
    'http://[::1]/admin',
    'http://[::ffff:127.0.0.1]/admin',
    'http://internal/api',
    'http://service.local/data',
    'file:///etc/passwd',
    'ftp://example.com/file.zip',
    'gopher://127.0.0.1:6379/_INFO',
    'https://user:pass@example.com/secret',
    'https://example.com:22/ssh',
    'not a valid url'
  ]
  for (const u of unsafeUrls) {
    assert.strictEqual(security.isSafeUrl(u), false, `Expected unsafe URL rejected: ${u}`)
  }
  assert.strictEqual(security.isSafeUrl('https://api.github.com/repos/test/test'), true)

  // 3. Path traversal & symlink traversal
  const baseDir = path.join(tmpDataDir, 'sandbox')
  const outsideDir = path.join(tmpDataDir, 'outside')
  fs.mkdirSync(baseDir, { recursive: true })
  fs.mkdirSync(outsideDir, { recursive: true })
  fs.writeFileSync(path.join(outsideDir, 'secret.txt'), 'TOP_SECRET')

  const validFile = security.safePath(baseDir, 'sub/data.json')
  assert.ok(validFile.startsWith(fs.realpathSync(baseDir)))

  for (const badPath of ['../outside/secret.txt', '..\\outside\\secret.txt', outsideDir, 'sub/\0bad.txt']) {
    assert.throws(() => security.safePath(baseDir, badPath), /blocked|null byte/i, `Expected safePath to reject: ${badPath}`)
  }

  // Symlink / junction traversal test
  const linkPath = path.join(baseDir, 'escape-link')
  fs.symlinkSync(outsideDir, linkPath, process.platform === 'win32' ? 'junction' : 'dir')
  assert.throws(() => security.safePath(baseDir, 'escape-link/secret.txt'), /Symlink traversal blocked/i)

  // 4. Prototype pollution protection
  const maliciousPayload = JSON.parse('{"name":"ok","__proto__":{"polluted":true},"constructor":{"prototype":{"p2":true}},"nested":{"prototype":{"p3":true}}}')
  const sanitized = security.sanitizeObject(maliciousPayload)
  assert.strictEqual(sanitized.name, 'ok')
  assert.strictEqual(({}).polluted, undefined, 'Object.prototype must not be polluted')
  assert.strictEqual(({}).p2, undefined)
  assert.strictEqual(Object.prototype.hasOwnProperty.call(sanitized, '__proto__'), false)
  assert.strictEqual(Object.prototype.hasOwnProperty.call(sanitized, 'constructor'), false)
  assert.strictEqual(Object.prototype.hasOwnProperty.call(sanitized.nested, 'prototype'), false)

  // 5. Security event logging (bounded + secret-redacted + async file)
  for (let i = 0; i < 215; i++) {
    security.logSecurityEvent('TEST_EVENT', { idx: i, token: 'Bearer secret-token-value-123' })
  }
  const events = security.getSecurityEvents(200)
  assert.strictEqual(events.length, 200, 'In-memory security events must be bounded to 200')
  assert.strictEqual(events[events.length - 1].details.token, '[REDACTED]')

  // 6. SSRF protection in lib/safefetch.js
  for (const badUrl of [
    'http://localhost/admin',
    'http://127.0.0.1:3000/admin',
    'http://10.0.0.5/internal',
    'http://[::1]/',
    'file:///etc/passwd',
    'not-a-url'
  ]) {
    await assert.rejects(() => safefetch.safeFetch(badUrl, { retries: 0 }), /SSRF blocked/i)
  }

  // 6a. DNS rebinding resistance: DNS lookup happens once, returns public IP, socket connects to pinned IP
  let dnsCalls = 0
  let connectedIp = null
  let tlsRejectUnauthorized = null
  const mockPublicHttps = makeMockHttpModule(({ opts, ip, res }) => {
    connectedIp = ip
    tlsRejectUnauthorized = opts.rejectUnauthorized
    res.statusCode = 200
    res.headers = { 'content-type': 'application/json' }
    res._body = JSON.stringify({ ok: true, source: 'public' })
  })
  const rebindLookup = async () => {
    dnsCalls++
    // First lookup returns public IP; if a second lookup occurred, it would return 127.0.0.1
    return dnsCalls === 1 ? [{ address: '93.184.216.34', family: 4 }] : [{ address: '127.0.0.1', family: 4 }]
  }
  const publicRes = await safefetch.safeFetch('https://api.example.com/v1/data', {
    retries: 0,
    dnsLookup: rebindLookup,
    httpsModule: mockPublicHttps
  })
  assert.strictEqual(publicRes.status, 200)
  assert.strictEqual(dnsCalls, 1, 'DNS lookup must only occur once per hop (no TOCTOU rebinding)')
  assert.strictEqual(connectedIp, '93.184.216.34', 'Socket must connect to exact validated IP')
  assert.strictEqual(tlsRejectUnauthorized, true, 'TLS certificate verification must remain enabled')
  assert.deepStrictEqual(await publicRes.json(), { ok: true, source: 'public' })

  // 6b. Mixed DNS response containing a private IP must be rejected
  await assert.rejects(
    () => safefetch.safeFetch('https://rebind.example.com/test', {
      retries: 0,
      dnsLookup: async () => [{ address: '93.184.216.34', family: 4 }, { address: '127.0.0.1', family: 4 }]
    }),
    /SSRF blocked/i
  )

  // 6c. Redirect to private IP or localhost must be blocked
  const mockRedirectToPrivate = makeMockHttpModule(({ res }) => {
    res.statusCode = 302
    res.headers = { location: 'http://192.168.1.1/router' }
  })
  await assert.rejects(
    () => safefetch.safeFetch('https://public-redirector.example.com/go', {
      retries: 0,
      dnsLookup: async () => [{ address: '93.184.216.34', family: 4 }],
      httpsModule: mockRedirectToPrivate
    }),
    /SSRF blocked/i
  )

  const mockRedirectToLocalhost = makeMockHttpModule(({ res }) => {
    res.statusCode = 302
    res.headers = { location: 'http://localhost:3000/admin/api/overview' }
  })
  await assert.rejects(
    () => safefetch.safeFetch('https://public-redirector.example.com/go2', {
      retries: 0,
      dnsLookup: async () => [{ address: '93.184.216.34', family: 4 }],
      httpsModule: mockRedirectToLocalhost
    }),
    /SSRF blocked/i
  )

  // 6d. Response size limit enforcement
  const mockHugeHttp = makeMockHttpModule(({ res }) => {
    res.statusCode = 200
    res.headers = { 'content-type': 'text/plain' }
    res._body = 'A'.repeat(2048)
  })
  await assert.rejects(
    () => safefetch.safeFetch('https://example.com/large', {
      retries: 0,
      maxBytes: 512,
      dnsLookup: async () => [{ address: '93.184.216.34', family: 4 }],
      httpsModule: mockHugeHttp
    }),
    /Response size exceeded maxBytes/i
  )

  const streamOptions={
    retries:0,dnsLookup:async()=>[{address:'93.184.216.34',family:4}],
    httpsModule:{request(opts,cb){
      const req=new EventEmitter()
      req.end=()=>{const response=require('node:stream').Readable.from([Buffer.alloc(5000),Buffer.alloc(3000)])
        response.statusCode=200;response.headers={};cb(response)}
      return req
    }}
  }
  const output=path.join(tmpDataDir,'stream-test.bin')
  const r8=await safefetch.safeFetch('https://example.com/ok',{...streamOptions,maxBytes:8000,output})
  assert.equal(r8.bytes,8000)
  assert.equal(fs.statSync(output).size,8000)
  await assert.rejects(()=>safefetch.safeFetch('https://example.com/large',{...streamOptions,maxBytes:7000,output:output+'.large'}),/Response size/)
  // 6e. Legitimate configured internal API URL exception (only when ABDUL_API_URL + ABDUL_API_KEY match)
  process.env.ABDUL_API_URL = 'http://127.0.0.1:3000'
  process.env.ABDUL_API_KEY = 'abdul-super-secret-key-998877'
  let seenApiKey = null
  const mockInternalApi = makeMockHttpModule(({ opts, res }) => {
    seenApiKey = opts.headers['x-api-key']
    res.statusCode = 200
    res.headers = { 'content-type': 'application/json' }
    res._body = JSON.stringify({ status: true })
  })
  const internalRes = await safefetch.safeFetch('http://127.0.0.1:3000/api/health', {
    retries: 0,
    httpModule: mockInternalApi
  })
  assert.strictEqual(internalRes.status, 200)
  assert.strictEqual(seenApiKey, 'abdul-super-secret-key-998877')
  // Unapproved internal port/host must still be blocked even when ABDUL_API_URL is set
  await assert.rejects(() => safefetch.safeFetch('http://127.0.0.1:6379/', { retries: 0 }), /SSRF blocked/i)

  // 7. Unauthorized access & eval restrictions
  const unauthReq = new EventEmitter()
  unauthReq.method = 'GET'
  unauthReq.url = '/admin/api/overview'
  unauthReq.headers = { host: 'localhost:3000' }
  unauthReq.socket = { remoteAddress: '203.0.113.10', encrypted: false }
  unauthReq.resume = () => {}
  const unauthRes = await new Promise((resolve) => {
    const res = {
      statusCode: 0,
      writeHead(code) { this.statusCode = code },
      end(body) { resolve({ statusCode: this.statusCode, body: String(body || '') }) }
    }
    webadmin.handle(unauthReq, res, new URL('/admin/api/overview', 'http://localhost:3000'))
  })
  assert.strictEqual(unauthRes.statusCode, 401, 'Unauthenticated admin API access must return 401')

  const evalPlugin = require('../plugins/owner/eval.js')
  assert.strictEqual(evalPlugin.owner, true, 'eval.js must be owner-only')
  assert.strictEqual(evalPlugin.category, 'owner', 'eval.js must be in owner category')
  const evalHaimiya = require('../plugins/owner/eval-haimiya.js')
  assert.strictEqual(evalHaimiya.owner, true, 'eval-haimiya.js must be owner-only')

  // 8. Database backup & recovery
  const dbDir = path.join(tmpDataDir, 'database')
  fs.mkdirSync(dbDir, { recursive: true })
  fs.writeFileSync(path.join(dbDir, 'owners.json'), JSON.stringify({ list: ['923001112223'] }))
  const buf = backup.buildBackupBuffer()
  const bundle = JSON.parse(buf.toString('utf8'))
  assert.strictEqual(backup.validateBackupBundle(bundle).ok, true)

  // Simulate data loss and restore
  fs.writeFileSync(path.join(dbDir, 'owners.json'), JSON.stringify({ list: [] }))
  const restored = backup.restoreBackupBundle(bundle)
  assert.strictEqual(restored.ok, true)
  assert.ok(restored.restored.includes('owners.json'))
  const recoveredOwners = JSON.parse(fs.readFileSync(path.join(dbDir, 'owners.json'), 'utf8'))
  assert.deepStrictEqual(recoveredOwners, { list: ['923001112223'] })

  console.log('PASS: test/security-overhaul.test.js (secrets, SSRF, DNS rebinding, redirects, path/symlink, prototype pollution, logging, auth, eval, backup recovery)')
}

run()
  .catch((err) => {
    console.error('FAIL: test/security-overhaul.test.js ->', err)
    process.exitCode = 1
  })
  .finally(() => {
    // Allow async security log writes to settle before removing temp dir
    setTimeout(() => {
      try { fs.rmSync(tmpDataDir, { recursive: true, force: true }) } catch {}
    }, 100)
  })
