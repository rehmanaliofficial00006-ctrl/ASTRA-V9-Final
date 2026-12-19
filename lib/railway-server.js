// cr: Abdul MD
// lib/railway-server.js — Abdul MD Multi-Server Pairing Portal (0-50 Slots) + ForceJoin + Owner Menu
'use strict'

const http = require('http')
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const config = require('../config.js')
const referral = require('./referral.js')
const subbot = require('./subbot.js')
const pairverify = require('./pairverify.js')
const forcejoin = require('./forcejoin.js')
const botcustom = require('./botcustom.js')
const menuflow = require('./menuflow.js')

const OWNER_MENU_PASSWORD = process.env.OWNER_MENU_PASSWORD || ('AmD9!' + require('crypto').randomBytes(12).toString('base64url'))
if (!process.env.OWNER_MENU_PASSWORD) console.log(`[WEB] OWNER_MENU_PASSWORD set nahi hai. Temporary strong password: ${OWNER_MENU_PASSWORD}`)
global.__ownerMenuPassword = OWNER_MENU_PASSWORD
let started = false

function readBody(req, maxBytes = 12 * 1024 * 1024) {
  return new Promise((resolve) => {
    const cl = Number(req.headers['content-length'] || 0)
    if (Number.isFinite(cl) && cl > maxBytes) {
      req.resume()
      return resolve({ __tooLarge: true })
    }
    const chunks = []
    let size = 0
    let done = false
    req.on('data', (c) => {
      if (done) return
      size += c.length
      if (size > maxBytes) {
        done = true
        req.resume()
        return resolve({ __tooLarge: true })
      }
      chunks.push(c)
    })
    req.on('end', () => {
      if (done) return
      done = true
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
        resolve(parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {})
      } catch {
        resolve({})
      }
    })
    req.on('error', () => { if (!done) { done = true; resolve({}) } })
  })
}

function safePwEq(a, b) {
  if (!a || !b) return false
  const ha = crypto.createHash('sha256').update(String(a)).digest()
  const hb = crypto.createHash('sha256').update(String(b)).digest()
  return crypto.timingSafeEqual(ha, hb)
}

function isAuthed(req, body) {
  try {
    const wa = require('./webadmin.js')
    if (typeof wa.getSession === 'function' && wa.getSession(req)) return true
    const pass = String(req.headers['x-admin-pass'] || body?.password || '').trim()
    if (!pass) return false
    return wa.checkPw(pass)
  } catch {
    const pass = String(req.headers['x-admin-pass'] || body?.password || '').trim()
    return safePwEq(pass, OWNER_MENU_PASSWORD)
  }
}

function escHtml(s) {
  return String(s || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))
}

function startRailwayServer() {
  if (started) return
  started = true
  const port = parseInt(process.env.PORT || '3000', 10)

  const server = http.createServer(async (req, res) => {
    try {
    let urlObj
    try { urlObj = new URL(req.url, `http://localhost:${port}`) } catch {
      res.writeHead(400, { 'Content-Type': 'application/json' })
      return res.end(JSON.stringify({ ok: false, error: 'Malformed URL' }))
    }
    const pathname = urlObj.pathname
    if (req.method === 'GET' && require('./portal-pwa')(pathname,res)) return
    pairverify.rememberOriginFromReq(req)
    if (await require('./apihub.js').handle(req, res, urlObj)) return
    try { if (await require('./webadmin.js').handle(req, res, urlObj)) return } catch (e) { console.log('[WEBADMIN]', e.message) }

    // ---- ENHANCED SHORT VERIFICATION REDIRECT LINK (/v, /v/<phone>, /verify, /s<OWNER_NUMBER>) ----
    const ownerSlug = 's' + pairverify.getOwnerVerifyNumber()
    const envOwnerSlug = pairverify.getVerifyNumber() ? ownerSlug : 's' + config.OWNER_NUMBER
    if (
      pathname === '/v' ||
      pathname === '/verify' ||
      pathname === '/' + ownerSlug ||
      pathname === '/' + envOwnerSlug ||
      pathname.startsWith('/v/') ||
      pathname.startsWith('/verify/') ||
      pathname.startsWith('/' + ownerSlug + '/') ||
      pathname.startsWith('/' + envOwnerSlug + '/')
    ) {
      const parts = pathname.split('/').filter(Boolean)
      const pathPhone = parts.length >= 2 ? parts[1] : ''
      const qPhone = urlObj.searchParams.get('phone') || urlObj.searchParams.get('u') || ''
      const targetPhone = config.toDigits(pathPhone || qPhone)
      const waTarget = pairverify.getWaRedirectUrl(targetPhone)
      const waDeep = pairverify.getWaDeepLink(targetPhone)
      const prefillMsg = pairverify.buildPrefillText(targetPhone)
      const ownerNumDisp = pairverify.getOwnerVerifyNumber()
      const botLabel = escHtml(botcustom.st.data.botname || config.botName || 'Abdul MD')

      // Direct HTTP 302 if explicitly requested (?raw=1)
      if (urlObj.searchParams.get('raw') === '1') {
        res.writeHead(302, { Location: waTarget, 'Cache-Control': 'no-store' })
        return res.end()
      }

      // Smart OG Preview + Ultra-Fast Mobile/Desktop Auto-Redirect Page
      const ua = String(req.headers['user-agent'] || '')
      const isPreviewBot = /WhatsApp|TelegramBot|facebookexternalhit|Twitterbot|Slackbot|Discordbot/i.test(ua)
      const redirectHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${botLabel} — Instant WhatsApp Verification</title>
      <meta property="og:title" content="🔐 ${botLabel} — Verify Your WhatsApp Number">
      <meta property="og:description" content="Click to open Owner WhatsApp (+${escHtml(ownerNumDisp)}) with pre-filled VERIFY message and unlock your bot automatically.">
      <meta property="og:type" content="website">
      ${isPreviewBot ? '' : `<meta http-equiv="refresh" content="1;url=${escHtml(waTarget)}">`}
      ${require('../apihub/website').redirectHead}
      <style>
        *{box-sizing:border-box}
        body{font:15px/1.5 system-ui,sans-serif;margin:0;padding:20px;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--ink)}
        .box{width:min(100%,440px);padding:26px;text-align:center;border-radius:var(--radius);border:1px solid var(--edge);background:var(--surface)}
        .pill{font-weight:700;font-size:11px;letter-spacing:.08em;color:var(--tone)}
        h1{font-size:24px;margin:12px 0}
        p,.small{color:var(--sub)}
        .small{font-size:12px;margin-top:12px}
        .msg,.btn,.btn2{display:block;padding:12px;border-radius:min(12px,var(--radius));margin-top:12px;font-weight:650;text-decoration:none}
        .msg{background:var(--paper);font-family:monospace;overflow-wrap:anywhere}
        .btn{background:linear-gradient(105deg,var(--fill),var(--end));color:#fff}
        .btn2{border:1px solid var(--edge);color:var(--tone)}
        a:focus-visible{outline:2px solid var(--tone);outline-offset:3px}
      </style></head><body>
      <div class="box">
        <div class="pill">⚡ AUTO-VERIFICATION REDIRECT</div>
        <h1>${botLabel}</h1>
        <p>Owner WhatsApp (<b>+${escHtml(ownerNumDisp)}</b>) open ho raha hai.<br>Neeche likha message bas <b>Send</b> kar dein — bot foran unlock ho jayega!</p>
        <div class="msg">${escHtml(prefillMsg)}</div>
        <a class="btn" id="openWa" href="${escHtml(waTarget)}">💬 Open Owner WhatsApp &amp; Send</a>
        <a class="btn2" href="${escHtml(waDeep)}">📱 Direct WhatsApp App Link</a>
        <div class="small">Auto-redirecting in 1 second...</div>
      </div>
      ${isPreviewBot ? '' : `<script>setTimeout(function(){ window.location.replace(${JSON.stringify(waTarget)}); }, 350);</script>`}
      </body></html>`

      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
      return res.end(redirectHtml)
    }


    // ---- EXTERNAL API ALERT WEBHOOK (Cookie Expiry / AI Quota Alerts from FULLMDAPI) ----
    if (pathname === '/api/external-alert' && req.method === 'POST') {
      const secret = String(process.env.BOT_ALERT_SECRET || process.env.ABDUL_API_KEY || '').split(/[\r\n,]+/)[0].trim()
      const hdrSecret = String(req.headers['x-alert-secret'] || '').trim()
      if (!secret || !hdrSecret || hdrSecret !== secret) {
        res.writeHead(401, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: 'Unauthorized alert webhook' }))
      }
      const raw = await readBody(req, 8192)
      let payload = {}
      try { payload = JSON.parse(raw || '{}') } catch {}
      const title = String(payload.title || 'External API Alert').slice(0, 120)
      const message = String(payload.message || '').slice(0, 1200)
      const kind = String(payload.type || 'external_api').slice(0, 48)
      try {
        await require('./owneralerts.js').sendAlert(kind, `🚨 *${title}*\n\n${message}`)
      } catch {}
      try {
        require('./webadmin.js').addAlert({ kind, title, message })
      } catch {}
      res.writeHead(200, { 'Content-Type': 'application/json' })
      return res.end(JSON.stringify({ ok: true }))
    }

    // ---- HEALTH CHECK ----
    if (pathname === '/health' || pathname === '/api/health') {
      const fj = forcejoin.getData()
      const servers = subbot.getServerList()
      const totalUsed = servers.reduce((a, s) => a + s.used, 0)
      const totalCap = subbot.getTotalCapacity()
      res.writeHead(200, { 'Content-Type': 'application/json' })
      return res.end(JSON.stringify({
        status: 'ok',
        bot: botcustom.st.data.botname || config.botName,
        mainBot: (global.__mainPairState || {}).status || 'starting',
        uptime: Math.floor(process.uptime()),
        activeSubBots: subbot.activeCount(),
        totalServers: servers.length,
        totalSlotsUsed: totalUsed,
        totalCapacity: totalCap,
        servers,
        forceJoinEnabled: !!fj.enabled,
        channels: fj.channels.length,
        groups: fj.groups.length
      }))
    }


    // ---- PUBLIC LIVE BRANDING SNAPSHOT (Synced in real-time with WhatsApp customization & /admin) ----
    if (pathname === '/api/branding') {
      const live = botcustom.getLive()
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      return res.end(JSON.stringify({ ok: true, ...live }))
    }

    // ---- LIVE DYNAMIC SERVER SLOT & HEALTH LIST (Synced with Telegram Bot) ----
    if (pathname === '/api/servers') {
      const servers = subbot.getServerList()
      const totalUsed = servers.reduce((a, s) => a + s.used, 0)
      const totalCap = subbot.getTotalCapacity()
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      return res.end(JSON.stringify({
        ok: true,
        totalServers: servers.length,
        active: subbot.activeCount(), uptime: Math.floor(process.uptime()),
        commands: require('./cmdstats').total(),
        minSlots: subbot.MIN_SLOTS,
        maxSlots: subbot.MAX_SLOTS,
        totalCapacity: totalCap,
        totalUsed,
        servers
      }))
    }

    // ---- OWNER MENU: DYNAMIC SERVER CRUD API (Create / Edit / Delete, 0-50 Slots) ----
    if (pathname === '/api/admin/servers' && req.method === 'POST') {
      const body = await readBody(req, 8192)
      if (!isAuthed(req, body)) {
        res.writeHead(401, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: 'Unauthorized' }))
      }
      const action = String(body.action || '').toLowerCase()
      try {
        let data = null
        if (action === 'create') {
          data = subbot.createServer({
            name: body.name,
            maxSlots: body.maxSlots ?? 50,
            region: body.region || 'Global',
            enabled: body.enabled !== false
          })
        } else if (action === 'edit') {
          const patch = {}
          if (body.name !== undefined) patch.name = body.name
          if (body.region !== undefined) patch.region = body.region
          if (body.maxSlots !== undefined) patch.maxSlots = body.maxSlots
          if (body.enabled !== undefined) patch.enabled = !!body.enabled
          data = subbot.editServer(body.id, patch)
        } else if (action === 'delete') {
          data = await subbot.deleteServer(body.id)
        } else if (action === 'reset_health') {
          data = subbot.resetServerHealth(body.id)
        } else {
          throw new Error('Invalid server action')
        }
        res.writeHead(200, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: true, data, servers: subbot.getServerList(), totalCapacity: subbot.getTotalCapacity() }))
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: e.message || 'Server action failed' }))
      }
    }

    // ---- FORCE-JOIN PUBLIC GATE DATA ----
    if (pathname === '/api/forcejoin') {
      const fj = forcejoin.getData()
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      return res.end(JSON.stringify({
        ok: true,
        enabled: !!fj.enabled,
        channels: (fj.channels || []).map((c) => ({ url: c.url, jid: c.jid || null })),
        groups: (fj.groups || []).map((g) => ({ url: g.url }))
      }))
    }

    // ---- LIVE MENU BANNER ----
    if (pathname === '/api/banner') {
      const volBanner = typeof botcustom.volumeBannerPath === 'function' ? botcustom.volumeBannerPath() : ''
      const candidates = [
        ...(volBanner ? [volBanner] : []),
        path.join(__dirname, 'media', 'menu_banner.jpg'),
        path.join(__dirname, '..', 'media', 'thumbnail.jpg')
      ]
      for (const imgPath of candidates) {
        try {
          if (fs.existsSync(imgPath)) {
            const buf = fs.readFileSync(imgPath)
            res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'no-store' })
            return res.end(buf)
          }
        } catch {}
      }
      res.writeHead(404)
      return res.end('No banner')
    }

    // ---- LIVE PAIRING STATUS POLLING ----
    if (pathname === '/api/status') {
      const target = String(urlObj.searchParams.get('target') || 'sub').toLowerCase()
      if (target === 'main') {
        const ms = global.__mainPairState || { status: 'starting' }
        const authed = isAuthed(req)
        res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
        return res.end(JSON.stringify(authed ? {
          status: ms.status,
          phone: ms.phone || null,
          pairingCode: ms.code || null,
          qrDataUrl: ms.qrDataUrl || null,
          lastError: ms.lastError || null
        } : {
          status: ms.status
        }))
      }
      const rawKey = String(urlObj.searchParams.get('phone') || '').trim()
      const lookupKey = rawKey.startsWith('qr_') ? rawKey : config.toJid(config.toDigits(rawKey))
      const st = subbot.getStatus(lookupKey)
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      return res.end(JSON.stringify(st))
    }

    if (pathname === '/api/main-status') {
      const ms = global.__mainPairState || { status: 'starting' }
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      return res.end(JSON.stringify(isAuthed(req) ? ms : { status: ms.status }))
    }

    // ---- OWNER MENU AUTH ----
    if (pathname === '/api/admin/auth' && req.method === 'POST') {
      const body = await readBody(req, 4096)
      if (!isAuthed(req, body)) {
        res.writeHead(401, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: 'Ghalat password! Access denied.' }))
      }
      const fj = forcejoin.getData()
      res.writeHead(200, { 'Content-Type': 'application/json' })
      return res.end(JSON.stringify({
        ok: true,
        mainBot: global.__mainPairState || { status: 'starting' },
        servers: subbot.getServerList(),
        settings: {
          botname: botcustom.st.data.botname || config.botName,
          ownername: botcustom.st.data.ownername || config.ownerName,
          ownernumber: botcustom.getOwnerNumber(),
          botdesc: botcustom.st.data.botdesc || '',
          bio: botcustom.st.data.bio || '',
          footer: botcustom.st.data.footer || global.footer || '',
          menuPromo: botcustom.st.data.menuPromo || global.menuPromo || '',
          menuAudio: botcustom.st.data.menuAudio || global.menuAudio || global.music || '',
          menuWithAudio: botcustom.st.data.menuWithAudio !== null ? !!botcustom.st.data.menuWithAudio : (global.menuWithAudio !== false),
          forceJoinEnabled: !!fj.enabled,
          channels: fj.channels.map((c) => c.url),
          groups: fj.groups.map((g) => g.url)
        }
      }))
    }

    // ---- OWNER MENU: MAIN BOT PAIRING ----
    if (pathname === '/api/admin/main/pair' && req.method === 'POST') {
      const body = await readBody(req, 4096)
      if (!isAuthed(req, body)) {
        res.writeHead(401, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: 'Unauthorized' }))
      }
      const mode = body.mode === 'qr' ? 'qr' : 'code'
      const phone = config.toDigits(body.phone || config.OWNER_NUMBER)
      if (typeof global.__pairMainViaWeb !== 'function') {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: 'Main bot pair handler unavailable' }))
      }
      try {
        const result = await global.__pairMainViaWeb(phone, mode)
        res.writeHead(result.ok ? 200 : 400, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify(result))
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: e.message || 'Main bot pairing failed' }))
      }
    }

    // ---- OWNER MENU: FORCEJOIN MANAGEMENT ----
    if (pathname === '/api/admin/forcejoin' && req.method === 'POST') {
      const body = await readBody(req, 8192)
      if (!isAuthed(req, body)) {
        res.writeHead(401, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: 'Unauthorized' }))
      }
      const action = String(body.action || '').toLowerCase()
      let result = { ok: false, error: 'Invalid action' }
      if (action === 'add_channel') {
        result = forcejoin.addChannel(body.url)
        if (result.ok && global.sock) {
          const arr = forcejoin.getData().channels
          const last = arr[arr.length - 1]
          forcejoin.resolveChannelJid(global.sock, last).catch(() => {})
        }
      }
      else if (action === 'del_channel') result = forcejoin.delChannel(body.index)
      else if (action === 'add_group') result = forcejoin.addGroup(body.url)
      else if (action === 'del_group') result = forcejoin.delGroup(body.index)
      else if (action === 'toggle') {
        const en = forcejoin.setEnabled(!!body.enabled)
        result = { ok: true, enabled: en }
      }
      const fj = forcejoin.getData()
      res.writeHead(result.ok ? 200 : 400, { 'Content-Type': 'application/json' })
      return res.end(JSON.stringify({
        ...result,
        forceJoinEnabled: !!fj.enabled,
        channels: fj.channels.map((c) => c.url),
        groups: fj.groups.map((g) => g.url)
      }))
    }

    // ---- OWNER MENU SAVE ----
    if (pathname === '/api/admin/save' && req.method === 'POST') {
      const body = await readBody(req, 12 * 1024 * 1024)
      if (body.__tooLarge) {
        res.writeHead(413, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: 'Upload too large. Song aur pictures alag save karein.' }))
      }
      if (!isAuthed(req, body)) {
        res.writeHead(401, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ ok: false, error: 'Unauthorized: Ghalat password.' }))
      }

      const applied = []
      const patch = {}
      if (typeof body.botname === 'string' && body.botname.trim()) patch.botname = body.botname.trim()
      if (typeof body.ownername === 'string' && body.ownername.trim()) patch.ownername = body.ownername.trim()
      if (typeof body.ownernumber === 'string' && body.ownernumber.trim()) {
        const ownDig = botcustom.normDigits(body.ownernumber)
        if (ownDig.length >= 10 && ownDig.length <= 15) patch.ownernumber = ownDig
      }
      if (typeof body.botdesc === 'string') patch.botdesc = body.botdesc.trim()
      if (typeof body.bio === 'string') patch.bio = body.bio.trim()
      if (typeof body.footer === 'string') patch.footer = body.footer.trim()
      if (typeof body.menuPromo === 'string') patch.menuPromo = body.menuPromo.trim()

      const prevAudio = botcustom.st.data.menuAudio || ''
      if (body.songBase64) {
        try { await require('./menu-song').upload(body.songBase64,patch); applied.push('Menu MP3 saved') }
        catch(e){
          res.writeHead(400,{'Content-Type':'application/json'})
          return res.end(JSON.stringify({ok:false,error:e.message}))
        }
      } else if (typeof body.menuAudio === 'string') {
        const cleanUrl = menuflow.normalizeAudioUrl(body.menuAudio)
        patch.menuAudio = cleanUrl
        if (cleanUrl && /^https?:\/\//i.test(cleanUrl)) {
          try {
            const dl = await menuflow.downloadAudioBuffer(cleanUrl, true)
            applied.push(`Menu Audio Cached (${(dl.buffer.length / 1024).toFixed(0)} KB)`)
          } catch (e) {
            applied.push(`Audio URL warning: ${e.message}`)
          }
        }
      }

      if (!body.songBase64 && typeof body.menuWithAudio === 'boolean') {
        patch.menuWithAudio = body.menuWithAudio
        if (patch.menuAudio && patch.menuAudio !== prevAudio && !body.menuWithAudio) {
          patch.menuWithAudio = true
          applied.push('Menu Audio Auto-ON')
        }
      }

      botcustom.savePatch(patch)

      if (typeof body.bannerBase64 === 'string' && body.bannerBase64.includes('base64,')) {
        try {
          const buf = Buffer.from(body.bannerBase64.split('base64,')[1], 'base64')
          if (buf.length > 500) {
            botcustom.saveBannerBuffer(buf)
            applied.push('Banner updated')
          }
        } catch {}
      }

      const sock = global.mainSock || global.sock
      if (sock) {
        if (patch.botname && typeof sock.updateProfileName === 'function') {
          await sock.updateProfileName(patch.botname).then(() => applied.push('WA Name')).catch(() => {})
        }
        const bioToSet = patch.bio || patch.botdesc
        if (bioToSet && typeof sock.updateProfileStatus === 'function') {
          await sock.updateProfileStatus(bioToSet).then(() => applied.push('WA Bio')).catch(() => {})
        }
        if (typeof body.dpBase64 === 'string' && body.dpBase64.includes('base64,') && sock.user?.id && typeof sock.updateProfilePicture === 'function') {
          try {
            const dpBuf = Buffer.from(body.dpBase64.split('base64,')[1], 'base64')
            if (dpBuf.length > 500) {
              const meJid = config.toJid(sock.user.id)
              await sock.updateProfilePicture(meJid, dpBuf).then(() => applied.push('WA DP')).catch(() => {})
            }
          } catch {}
        }
      }

      res.writeHead(200, { 'Content-Type': 'application/json' })
      return res.end(JSON.stringify({
        ok: true,
        message: 'Bot settings save ho gayin!' + (applied.length ? ' (' + applied.join(', ') + ')' : '')
      }))
    }

    // ---- USER PAIRING ENDPOINT (DYNAMIC SERVERS 0-50 SLOTS + FORCEJOIN GATE) ----
    if (pathname === '/api/pair' && req.method === 'POST') {
      const body = await readBody(req, 16384)
      const mode = body.mode === 'qr' ? 'qr' : 'code'
      const refCode = String(body.refCode || '').trim().toUpperCase()
      const serverId = parseInt(body.serverId, 10) || 0
      try {
        if (!require('./webadmin.js').isPublicPairingEnabled()) {
          res.writeHead(403, { 'Content-Type': 'application/json' })
          return res.end(JSON.stringify({
            ok: false,
            code: 'PUBLIC_PAIRING_OFF',
            error: 'Public pairing abhi owner ki taraf se temporarily band hai. Thori der baad dobara try karein.'
          }))
        }
      } catch {}

      let cleanPhone = ''
      if (mode === 'code') {
        const v = config.validatePhone(body.phone)
        if (!v.ok) {
          res.writeHead(400, { 'Content-Type': 'application/json' })
          return res.end(JSON.stringify({ ok: false, code: v.code, error: v.error }))
        }
        cleanPhone = v.digits
      } else {
        cleanPhone = config.toDigits(body.phone || '')
      }

      const userJid = cleanPhone ? config.toJid(cleanPhone) : `qr_${Date.now()}@s.whatsapp.net`
      if (refCode && cleanPhone) referral.redeem(userJid, refCode)

      try {
        const result = await subbot.startConnect(userJid, cleanPhone, null, { mode, serverId })
        const status = result.ok ? 200 : (result.code === 'SERVER_BUSY' || result.code === 'NO_SERVERS' ? 503 : result.code === 'TIMEOUT' ? 504 : 400)
        res.writeHead(status, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify(result))
      } catch (e) {
        console.log(`[API:/api/pair] server=S${serverId} target=${config.maskPhone(cleanPhone)} error=${e?.message || e}`)
        res.writeHead(500, { 'Content-Type': 'application/json' })
        const raw = String(e?.message || 'Pairing failed')
        const sharpIssue = /sharp|libvips|ERR_DLOPEN/i.test(raw)
        return res.end(JSON.stringify({
          ok: false,
          code: sharpIssue ? 'ENGINE_STARTING' : 'INTERNAL_ERROR',
          error: sharpIssue ? 'Server ka image engine abhi tayyar ho raha hai. 30 second baad dobara try karein.' : raw.slice(0, 300)
        }))
      }
    }

    // ---- RENDER PAIRING PORTAL ----
    const liveBrand = botcustom.getLive()
    const botname = escHtml(liveBrand.botname || 'Abdul MD')
    const ownerNameDisp = escHtml(liveBrand.ownername || 'Abdul MD')
    const ownerNum = escHtml(liveBrand.ownernumber || config.OWNER_NUMBER)
    const upMin = Math.floor(process.uptime() / 60)
    const c = referral.cfg()
    const fj = forcejoin.getData()
    const mainConnected = (global.__mainPairState || {}).status === 'connected'
    const servers = subbot.getServerList()
    const totalUsed = servers.reduce((a, s) => a + s.used, 0)
    const totalCap = subbot.getTotalCapacity()
    const top = referral.leaderboard(5)
    const topHtml = top.length
      ? top.map((u, i) => `<div class="lb-row"><span>#${i + 1} +${escHtml(config.maskPhone(u.id))}</span><b>${u.valid} valid</b></div>`).join('')
      : '<div class="sub">No valid referrals yet.</div>'

    const hasChannelGate = !!(fj.enabled && fj.channels.length > 0)
    const html = require('./portal-ui')({
      botname, ownerNameDisp, ownerNum, upMin, c, mainConnected, totalUsed, totalCap, topHtml, hasChannelGate
    })

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(html)
    } catch (err) {
      console.log('[RAILWAY:HTTP]', err?.message || err)
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: false, error: 'Internal server error' }))
      } else if (!res.writableEnded) {
        res.end()
      }
    }
  })

  require('./apihub.js').load()
  server.listen(port, '0.0.0.0', () => {
    console.log(`[RAILWAY] ${config.botName} Multi-Server Pairing Portal live on port ${port}`)
  })
  server.on('error', (err) => console.log('[RAILWAY] Server warning:', err.message))
}

module.exports = { startRailwayServer }
