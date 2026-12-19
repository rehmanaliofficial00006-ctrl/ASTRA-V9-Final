// xtools.js — XTOOLS: 6 tools gratis dari xavrels-multitools.vercel.app
// Diadaptasi dari scraper CLI CommonJS milik IzzXd (all-tools-mva5h3b2.js) → plugin elysia-assistant v5.0
// Source web : https://xavrels-multitools.vercel.app
// Scraper    : IzzXd (https://whatsapp.com/channel/0029VbCv97v9Bb5tC5cZFl0K)
//
// Tools (semua GRATIS — gak pakai coin, beda sama /api/react yang coin):
//   cecan   → foto cecan random (7 negara)            [GET /api/random-cecan]
//   brat    → video brat dari teks                    [POST /api/brat-vid]
//   iqc     → gambar fake chat iPhone + jam + batre   [POST /api/iqc-generator]
//   blur    → efek blur gambar (URL / reply gambar)   [POST /api/to-blur]
//   boom    → efek boom gambar (URL / reply gambar)   [POST /api/to-boom]
//   fpreset → cari preset Free Fire dari link TikTok  [POST /api/fpreset]
//
// Protokol: POST /api/session (header Origin WAJIB) → token (expire ±600s,
// bind IP). Semua request bawa X-Session-Token, 401 → refresh token → retry 1x.
// Catatan: react (channel WA) GAK dibawa ke sini — pakai plugin xreact.js
// (v2 native, gratis, pakai nomor bot sendiri).

import axios from 'axios'

// ====== KONFIG ======
const API_BASE = 'https://xavrels-multitools.vercel.app'
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
const SESSION_TIMEOUT = 15000
const REQ_TIMEOUT = 60000      // gambar/video
const BRAT_TIMEOUT = 90000     // video brat lebih lama (setia scraper asli)
const BRAT_MAX = 300           // batas teks biar gak abuse server
// ====================

const pluginConfig = {
    name: 'xtools',
    alias: ['xavrelstools', 'xavrelstool'],
    category: 'tools',
    description: '6 tools gratis dari xavrels-multitools: cecan random, video brat, fake chat iPhone (IQC), blur, boom, cari preset Free Fire dari TikTok',
    usage: '/xtools cecan|brat|iqc|blur|boom|fpreset <argumen>',
    example: '/xtools brat halo dunia',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 10,
    energi: 0,
    isEnabled: true
}

// Server cuma terima 4 negara ini (dicek live 16 Okt: malaysia/thailand/vietnam
// udah dihapus server, dan pakai bahasa Inggris — 'jepang' DITOLAK):
//   400 {"error":"Negara tidak tersedia. Pilih: china, japan, korea, indonesia."}
const NEGARA = {
    indonesia: 'indonesia', indo: 'indonesia',
    japan: 'japan', jepang: 'japan',
    korea: 'korea', korean: 'korea',
    china: 'china', cina: 'china'
}
const LIST_NEGARA = 'indonesia, japan, korea, china'

const HELP = `🧰 *XTOOLS* — 6 tools gratis (xavrels-multitools)

› /xtools cecan [negara]
  Foto cecan random — negara: ${LIST_NEGARA}
› /xtools brat <teks>
  Video brat dari teks (maks ${BRAT_MAX} karakter)
› /xtools iqc <teks> [jam] [batre]
  Fake chat iPhone — contoh: /xtools iqc halo ges 12.30 80
› /xtools blur <url gambar>
  Efek blur — atau *reply gambar* lalu: /xtools blur
› /xtools boom <url gambar>
  Efek boom — atau *reply gambar* lalu: /xtools boom
› /xtools fpreset <link tiktok>
  Cari preset Free Fire dari video TikTok

Contoh:
/xtools cecan jepang
/xtools brat aku dan kamu
/xtools blur https://picsum.photos/512

Catatan: react channel WA ada di /xreact (native, gratis).
Sumber API: xavrels-multitools.vercel.app`

// ============================== SESSION (cache + single-flight + 401 retry) ==============================

let cachedSession = { token: null, exp: 0 }
let sessionInflight = null

function baseHeaders(token) {
    return {
        'Origin': API_BASE,
        'Referer': `${API_BASE}/`,
        'User-Agent': UA,
        'Accept': 'application/json, image/*, video/*, */*',
        'X-Session-Token': token
    }
}

async function getSession(force = false) {
    const now = Date.now()
    if (!force && cachedSession.token && cachedSession.exp > now + 30000) return cachedSession.token
    if (!force && sessionInflight) return sessionInflight

    sessionInflight = (async () => {
        try {
            const res = await axios({
                method: 'POST',
                url: `${API_BASE}/api/session`,
                headers: { 'Origin': API_BASE, 'Referer': `${API_BASE}/`, 'User-Agent': UA, Accept: 'application/json' },
                timeout: SESSION_TIMEOUT,
                validateStatus: () => true
            })
            const d = res.data
            if (res.status !== 200 || !d || !d.ok || !d.token) {
                throw new Error('Gagal dapet session dari server Xavrels.')
            }
            cachedSession.token = d.token
            cachedSession.exp = Date.now() + (d.expiresIn || 600) * 1000
            return cachedSession.token
        } finally {
            sessionInflight = null
        }
    })()
    return sessionInflight
}

async function apiReq(endpoint, { method = 'POST', data = null, headers = {}, timeout = REQ_TIMEOUT, responseType = 'json' } = {}, retry = true) {
    const token = await getSession()
    const cfg = {
        method,
        url: `${API_BASE}${endpoint}`,
        headers: { ...baseHeaders(token), ...headers },
        timeout,
        responseType,
        validateStatus: () => true
    }
    if (data && String(method).toUpperCase() !== 'GET') {
        cfg.data = data
        // multipart (form-data package punya getHeaders) → JANGAN set Content-Type manual
        // (boundary harus ke-set otomatis oleh axios), selain itu JSON default
        const isMultipart = typeof data.getHeaders === 'function' && typeof data.append === 'function'
        if (!isMultipart && !headers['Content-Type'] && typeof data === 'object' && !Buffer.isBuffer(data)) {
            cfg.headers['Content-Type'] = 'application/json'
        }
    }
    let res = await axios(cfg)
    if (res.status === 401 && retry) {
        const fresh = await getSession(true)
        cfg.headers = { ...baseHeaders(fresh), ...headers }
        res = await axios(cfg)
    }
    if (res.status === 429) {
        throw new Error('Server lagi ramai (rate limit). Tunggu ±30 detik, coba lagi ya.')
    }
    return res
}

// ============================== HELPER ==============================

// axios responseType arraybuffer → pastiin Buffer + validasi konten
function ambilMedia(res, jenis) {
    const buf = Buffer.from(res.data)
    const ct = String(res.headers['content-type'] || '')
    if (!/^image\/|^video\//.test(ct)) {
        let detail = ''
        try { const j = JSON.parse(buf.toString('utf8')); detail = j.error || j.message || '' } catch { /* bukan JSON */ }
        throw new Error(detail || `Server gak balikin ${jenis} (content-type: ${ct || '?'})`)
    }
    if (buf.length < 512) throw new Error(`${jenis} dari server kekecilan/kehapus, coba lagi.`)
    return { buf, ct }
}

async function errorDariRes(res, fallback) {
    let msg = ''
    try {
        const j = JSON.parse(Buffer.from(res.data).toString('utf8'))
        msg = j.error || j.message || ''
    } catch { /* biarin fallback */ }
    if (!msg) msg = fallback || 'Server error'
    return new Error(`${msg} (${res.status})`)
}

// form-data (opsional — bot yang gak punya tetap aman, jalur URL tetap jalan)
async function getFormData() {
    try {
        const m = await import('form-data')
        return m.default
    } catch {
        return null
    }
}

async function kirimGambar(m, sock, buf, caption, mime) {
    await sock.sendMessage(m.chat, { image: buf, caption, mimetype: mime || undefined }, { quoted: m })
}

// ============================== TOOLS ==============================

async function toolCecan(m, sock, negaraInput) {
    const key = String(negaraInput || 'indonesia').toLowerCase().trim()
    const negara = NEGARA[key]
    if (!negara) {
        return m.reply(`🌍 Negara gak dikenal: *${negaraInput}*\nPilihan: ${LIST_NEGARA}\n(sinonim jepang→japan, korean→korea, cina→china, indo→indonesia juga bisa)\n⚠️ Malaysia/Thailand/Vietnam udah dihapus dari server.`)
    }
    await m.reply(`⏳ Nyariin cecan ${negara}…`)
    const res = await apiReq(`/api/random-cecan?country=${encodeURIComponent(negara)}`, { method: 'GET', responseType: 'arraybuffer' })
    if (res.status !== 200) throw await errorDariRes(res, 'Server gak bisa kasih foto, coba lagi.')
    const { buf } = ambilMedia(res, 'foto')
    await kirimGambar(m, sock, buf, `📸 Cecan *${negara}*\n🧰 xavrels-multitools`, 'image/jpeg')
}

async function toolBrat(m, sock, teks) {
    if (!teks) return m.reply(`❌ Teksnya mana?\nContoh: /xtools brat halo dunia`)
    const t = teks.trim()
    if (t.length > BRAT_MAX) return m.reply(`❌ Teks kepanjangan (maks ${BRAT_MAX} karakter, punyamu ${t.length}).`)
    await m.reply('⏳ Ngelukis video brat…')
    const res = await apiReq('/api/brat-vid', { data: { text: t }, responseType: 'arraybuffer', timeout: BRAT_TIMEOUT })
    if (res.status !== 200) throw await errorDariRes(res, 'Gagal bikin video brat.')
    const { buf } = ambilMedia(res, 'video')
    await sock.sendMessage(m.chat, { video: buf, mimetype: 'video/mp4', caption: `🎬 Brat: ${t.length > 60 ? t.slice(0, 60) + '…' : t}\n🧰 xavrels-multitools` }, { quoted: m })
}

async function toolIqc(m, sock, args) {
    // format fleksibel: teks bebas + token jam (12.30 / 12:30) + token batre (80 / 80%)
    let teks = [], jam = '12.00', batre = 100
    for (const tkn of args) {
        if (/^\d{1,2}[.:]\d{2}$/.test(tkn)) jam = tkn.replace(':', '.')
        else if (/^\d{1,3}%?$/.test(tkn)) batre = parseInt(tkn, 10)
        else teks.push(tkn)
    }
    const t = teks.join(' ').trim()
    if (!t) return m.reply(`❌ Teksnya mana?\nContoh: /xtools iqc halo ges 12.30 80\n(teks bebas, jam & batre opsional)`)
    if (!/^\d{1,2}\.\d{2}$/.test(jam)) jam = '12.00'
    if (!Number.isFinite(batre) || batre < 1 || batre > 100) batre = 100
    await m.reply('⏳ Nyusun chat iPhone…')
    const res = await apiReq('/api/iqc-generator', { data: { teks: t, jam, batre }, responseType: 'arraybuffer' })
    if (res.status !== 200) throw await errorDariRes(res, 'Gagal bikin gambar IQC.')
    const { buf } = ambilMedia(res, 'gambar')
    await kirimGambar(m, sock, buf, `💬 IQC: ${t.length > 60 ? t.slice(0, 60) + '…' : t}\n🕐 ${jam}  🔋 ${batre}%\n🧰 xavrels-multitools`, 'image/png')
}

async function toolEfek(m, sock, sub, urlInput) {
    const label = sub === 'blur' ? 'blur' : 'boom'
    let res
    if (urlInput && /^https?:\/\//i.test(urlInput)) {
        // jalur URL (JSON)
        await m.reply(`⏳ Nerapin efek *${label}* dari URL…`)
        res = await apiReq(`/api/to-${label}`, { data: { url: urlInput }, responseType: 'arraybuffer', timeout: 45000 })
    } else {
        // jalur reply gambar (form-data upload)
        let buf = null
        try {
            const q = m.quoted
            const mime = q?.mimetype || q?.mtype || ''
            if (q && /^image\//i.test(String(mime))) {
                if (typeof q.download === 'function') buf = await q.download()
                else if (typeof m.download === 'function') buf = await m.download()
            }
        } catch { buf = null }
        if (!buf || !Buffer.isBuffer(buf) || buf.length === 0) {
            return m.reply(`❌ Kirim *URL gambar* atau *reply gambar* bareng command.\nContoh: /xtools ${label} https://picsum.photos/512`)
        }
        const FormData = await getFormData()
        if (!FormData) {
            return m.reply('❌ Buat gambar reply butuh modul form-data di server yang gak kepasang. Pakai URL gambar aja:\n/xtools ' + label + ' <url>')
        }
        await m.reply(`⏳ Nerapin efek *${label}* dari gambar lu…`)
        const form = new FormData()
        form.append('image', buf, { filename: 'image.jpg', contentType: 'image/jpeg' })
        res = await apiReq(`/api/to-${label}`, { data: form, responseType: 'arraybuffer', timeout: 45000 })
    }
    if (res.status !== 200) throw await errorDariRes(res, `Gagal bikin efek ${label}.`)
    const { buf: out } = ambilMedia(res, 'gambar')
    await kirimGambar(m, sock, out, `✨ Efek *${label}*\n🧰 xavrels-multitools`, sub === 'blur' ? 'image/png' : 'image/jpeg')
}

async function toolFpreset(m, sock, url) {
    if (!url || !/^https?:\/\//i.test(url)) {
        return m.reply(`❌ Kasih link video TikTok.\nContoh: /xtools fpreset https://www.tiktok.com/@user/video/xxxx`)
    }
    await m.reply('⏳ Nyari preset Free Fire di video itu…')
    const res = await apiReq('/api/fpreset', { data: { url } })
    if (res.status !== 200) throw await errorDariRes(res, 'Gagal ngecek link TikTok.')
    const d = res.data
    if (!d || !d.ok) throw new Error(d?.error || 'Gagal ambil preset Free Fire.')
    const r = d.result || {}
    const baris = []
    baris.push('🎯 *FPRESET FREE FIRE*')
    if (r.sourceUrl) baris.push(`📹 ${r.sourceUrl}`)
    if (r.author || r.nickname) baris.push(`👤 ${r.nickname || ''}${r.nickname && r.author ? ' ' : ''}${r.author || ''}`.trim())
    if (r.bio) baris.push(`📝 Bio: ${r.bio}`)
    if (r.caption) baris.push(`💬 Caption: ${r.caption}`)
    if (r.found) {
        // tampilkan semua field string lain yang kemungkinan link preset (resilient kalau schema berubah)
        const SKIP = new Set(['found', 'message', 'sourceUrl', 'avatar', 'videoId', 'author', 'nickname', 'bio', 'caption'])
        let ada = false
        for (const [k, v] of Object.entries(r)) {
            if (SKIP.has(k)) continue
            if (typeof v === 'string' && v.trim() && /^https?:\/\//i.test(v.trim())) {
                baris.push(`✅ Preset: ${v.trim()}`)
                ada = true
            }
        }
        if (!ada && r.message) baris.push(`ℹ️ ${r.message}`)
        if (!ada && !r.message) baris.push('✅ Preset ketemu (cek link di atas / di caption video).')
    } else {
        baris.push(`❌ ${r.message || 'Preset gak ketemu di video ini (dicek bio + komentar).'}`)
    }
    baris.push('🧰 xavrels-multitools')
    return m.reply(baris.join('\n'))
}

// ============================== HANDLER ==============================

async function handler(m, { sock }) {
    const argz = (m.text || '').trim()
    if (!argz || /^(help|-h|--help)$/i.test(argz)) return m.reply(HELP)

    const parts = argz.split(/\s+/)
    const sub = (parts[0] || '').toLowerCase()
    const rest = parts.slice(1)

    try {
        switch (sub) {
            case 'cecan':
                return await toolCecan(m, sock, rest[0])
            case 'brat':
                return await toolBrat(m, sock, rest.join(' '))
            case 'iqc':
                return await toolIqc(m, sock, rest)
            case 'blur':
            case 'boom':
                return await toolEfek(m, sock, sub, rest[0])
            case 'fpreset':
                return await toolFpreset(m, sock, rest[0])
            default:
                return m.reply(HELP)
        }
    } catch (e) {
        const msg = e && e.message ? e.message : 'Gagal proses.'
        if (/timeout|ECONNABORTED/i.test(msg)) return m.reply('⌛ Server-nya lambat banget, timeout. Coba lagi ya.')
        if (/ENOTFOUND|ECONNREFUSED|EAI_AGAIN|getaddrinfo/i.test(msg)) return m.reply('📡 Gak bisa nyambung ke server Xavrels. Coba lagi nanti.')
        return m.reply(`❌ ${msg}`)
    }
}

export { pluginConfig as config, handler }