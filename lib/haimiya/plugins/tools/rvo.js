/**
 * © Kureza MD — Haimiya MD V1
 * Created by Kureza
 */

/*
 * Read View Once (.rvo .readviewonce .bukavo .vv .vo .viewonce .liatvo .openvo .readvo .rvo2 + nama dari .setvvcmd)
 * Memakai engine Haimiya MD (lib/viewonce.cjs): media sekali-lihat diunduh & disimpan begitu pesan MASUK
 * (index.js → capture), jadi tetap bisa dibuka walau sudah dilihat / kedaluwarsa di server WhatsApp.
 */

const vo = require('../../lib/viewonce.cjs');
const vvstore = require('../../lib/vvstore.cjs');

// false = hanya owner. true = semua orang boleh (seperti di Haimiya MD).
const SEMUA_BOLEH = false;

let handler = async (m, ctx) => {
    const { command, isCreator, Reply, checkLimit, addLimit, isPremium } = ctx;
    const sock = ctx.KUREZA || ctx.sock;

    if (!SEMUA_BOLEH && !isCreator) return Reply('❌ Fitur ini khusus Owner.');
    if (!isCreator && typeof checkLimit === 'function' && checkLimit(m.sender, isPremium, isCreator)) {
        return Reply(global.mess?.limit || '❌ Limit harian kamu habis!');
    }

    await sock.sendMessage(m.chat, { react: { text: '⏳', key: m.key } }).catch(() => {});
    await vo.runVV({ sock, msg: m, cmdName: command });
    if (!isCreator && typeof addLimit === 'function') addLimit(m.sender, isPremium, isCreator);
    await sock.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
};

// getter: nama kustom dari .setvvcmd ikut terbaca tanpa edit file
Object.defineProperty(handler, 'command', { enumerable: true, get: () => vvstore.commands() });
handler.help = ['rvo (reply pesan sekali lihat)'];
handler.tags = ['tools'];

module.exports = handler;
