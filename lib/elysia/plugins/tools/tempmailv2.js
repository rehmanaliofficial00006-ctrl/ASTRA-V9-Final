import https from 'https';
import http from 'http';

const pluginConfig = {
    name: 'tempmailv2',
    alias: ['tmp2', 'tempv2'],
    category: 'tools',
    description: 'Tempmail Generator & Inbox Checker using CleanTempMail',
    usage: '.tempmailv2 [custom/random]',
    example: '.tempmailv2',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 3,
    energi: 1,
    isEnabled: true
}

const BASE = 'https://cleantempmail.com';

function cleanRequest(url, options = {}) {
    return new Promise((resolve, reject) => {
        const u = new URL(url);
        const mod = u.protocol === 'https:' ? https : http;
        const opts = {
            hostname: u.hostname,
            port: u.port,
            path: u.pathname + u.search,
            method: options.method || 'GET',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
                'Origin': BASE,
                'Referer': BASE + '/',
                ...options.headers,
            },
        };
        const req = mod.request(opts, (res) => {
            let data = '';
            res.on('data', (c) => data += c);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); }
                catch { resolve(data); }
            });
        });
        req.on('error', reject);
        if (options.body) req.write(JSON.stringify(options.body));
        req.end();
    });
}

async function generateEmail() {
    return cleanRequest(`${BASE}/api/generate-email`);
}

async function getInbox(email) {
    return cleanRequest(`${BASE}/api/emails?email=${encodeURIComponent(email)}`);
}

async function handler(m, { sock, conn, prefix, command, reply }) {
    const client = sock || conn;
    const mReply = reply || (async (txt) => await client.sendMessage(m.chat, { text: txt }, { quoted: m }));

    try {
        await client.sendMessage(m.chat, { react: { text: '⏳', key: m.key } });

        // 1. Generate temp mail baru
        const genResult = await generateEmail();
        const email = genResult?.email || genResult?.result?.email || (typeof genResult === 'string' ? JSON.parse(genResult)?.email : null);

        if (!email) {
            throw new Error('Gagal membuat email sementara dari server.');
        }

        const info = await mReply(
            `╭─〔 📨 *TEMP MAIL V2* 〕─╮\n` +
            `│\n` +
            `│ 📧 *Email*\n` +
            `│ ${email}\n` +
            `│\n` +
            `│ ⏳ Status: Memantau inbox...\n` +
            `│ (Maksimal 2 menit)\n` +
            `│\n` +
            `╰──────────────╯\n\n` +
            `> *Creator:* HaidarApis`
        );

        let mailData = null;
        const started = Date.now();
        const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

        // 2. Loop pengecekan inbox selama 2 menit
        while (Date.now() - started < 120000) {
            try {
                const inboxRes = await getInbox(email);
                const mails = inboxRes?.emails || inboxRes?.data || inboxRes || [];
                
                if (Array.isArray(mails) && mails.length > 0) {
                    mailData = mails[0];
                    break;
                }
            } catch (e) {
                console.log('[TEMPMAILV2 ERROR]', e.message);
            }
            await sleep(5000);
        }

        if (!mailData) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.key } });
            return mReply(`⏰ *TIMEOUT*\n\n> Tidak ada email yang masuk ke *${email}* dalam waktu 2 menit.`);
        }

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.key } });

        const subject = mailData.subject || 'Tanpa Subjek';
        const bodyContent = mailData.body || mailData.text || mailData.html || 'Tidak ada konten.';
        
        // Ekstrak link jika ada di dalam email
        const matches = bodyContent.match(/https?:\/\/[^\s<>"')\]]+/gi) || [];
        const links = [...new Set(matches)];

        let linkText = links.length > 0 
            ? links.map((url, i) => `🔗 *Link ${i + 1}:*\n${url}`).join('\n\n')
            : `Isi Pesan:\n${bodyContent.substring(0, 300)}`;

        return mReply(
            `╭─〔 ✉️ *EMAIL MASUK* 〕─╮\n` +
            `│\n` +
            `│ 📧 ${email}\n` +
            `│ 📌 *Subjek:* ${subject}\n` +
            `│\n` +
            `╰────────────────────────╯\n\n` +
            `${linkText}\n\n` +
            `> ✦ *Tempmail v2 CleanTempMail*`
        );

    } catch (error) {
        console.error('TempMailV2 Error:', error);
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.key } });
        await mReply('❌ *GAGAL*\n\n> ' + error.message);
    }
}

export { pluginConfig as config, handler }