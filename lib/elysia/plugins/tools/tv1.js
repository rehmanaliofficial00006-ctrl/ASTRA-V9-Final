/**
 * tv1.js — View Once Teks (sekali lihat)
 * ---------------------------------------------------------------------------
 * Sumber: plugin ELLA-MD "VIEW ONCE TEKS" (fitur2.js), diadaptasi ke format
 * plugin standar bot ini (pluginConfig + handler m/sock, export config).
 * Mekanismenya sama persis dengan aslinya: teks dibungkus viewOnceMessageV2
 * + trik dummy sticker (stickerMessage placeholder) supaya client WA
 * menampilkan pesan teks sebagai view-once. Relay via sock.relayMessage.
 */

import { generateWAMessageFromContent, jidNormalizedUser } from "@whiskeysockets/baileys";

const pluginConfig = {
  name: "tv1",
  alias: [],
  category: "tools",
  description: "Kirim teks sebagai pesan view once (sekali lihat)",
  usage: ".tv1 <teks>",
  example: ".tv1 halo dunia",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 1,
  isEnabled: true,
};

const normJid = (jid) => String(jid ?? "").replace(/:\d+@/, "@");

function buildViewOnceTextContent(text) {
    return {
        viewOnceMessageV2: {
            message: {
                extendedTextMessage: {
                    text: text,
                    stickerMessage: {
                        url: 'https://mmg.whatsapp.net/v/t62.15575-24/838681769_1105927592371830_8363287242044725533_n.enc?ccb=11-4&oh=01_Q5Aa5wHO2cDTHJ8K7Ug84Xp3wo_2KZFhQBjU3c7zQ9K1wGPOeg&oe=6AEDD807&_nc_sid=5e03e0&mms3=true',
                        fileSha256: 'N4NM86LkLKR2F8HOCOePzE0ba+gulykmpFsDC6Meg7Q=',
                        fileEncSha256: 'NRVwxUfUdzTS+sFL27SrrLz5uzRtWhwiC+WuIS40Xck=',
                        mediaKey: 'vTUIi4OyjHllkU5yOTPy4GgXWk2+0aHacW7pNK1ILAk=',
                        mimetype: 'image/webp',
                        height: 64,
                        width: 64,
                        directPath: '/v/t62.15575-24/838681769_1105927592371830_8363287242044725533_n.enc?ccb=11-4&oh=01_Q5Aa5wHO2cDTHJ8K7Ug84Xp3wo_2KZFhQBjU3c7zQ9K1wGPOeg&oe=6AEDD807&_nc_sid=5e03e0',
                        fileLength: 590278,
                        mediaKeyTimestamp: 1791367370,
                        isAnimated: false,
                        stickerSentTs: 1791384276000,
                        isAvatar: false,
                        isAiSticker: false,
                        isLottie: false,
                        premium: 0
                    },
                    viewOnce: true
                }
            }
        }
    };
}

async function handler(m, { sock, text, command, prefix }) {
  const cmd = command || "tv1";
  const pre = prefix || ".";

  // Prioritas m.args (sudah diparse loader, tanpa token command).
  // Fallback: buang token command di depan teks manual.
  let body = Array.isArray(m.args) && m.args.length ? m.args.join(" ") : "";
  if (!body) {
    body = String(text ?? m.text ?? "").trim();
    body = body.replace(new RegExp(`^[.!/#]?${cmd}\\b\\s*`, "i"), "").trim();
  }

  if (!body) {
    return m.reply(
      `👁️ *VIEW ONCE TEKS*\n\n> Masukkan teks yang mau dikirim sekali lihat\n\n\`Contoh: ${pre}${cmd} rahasia nih bro\``
    );
  }

  const target = m.chat;
  if (!target || target === 'status@broadcast') {
    return m.reply('❌ Chat tujuan tidak valid.');
  }

  if (typeof sock?.relayMessage !== 'function') {
    return m.reply('❌ Socket tidak menyediakan relayMessage().');
  }

  try {
    const userJid = normJid(sock.user?.id || sock.user?.jid);
    if (!userJid) throw new Error('JID bot belum tersedia di socket.');

    const msg = generateWAMessageFromContent(
      target,
      buildViewOnceTextContent(body),
      { userJid }
    );

    await sock.relayMessage(target, msg.message, {
      messageId: msg.key.id
    });

    try { await m.react("✅"); } catch {}
  } catch (e) {
    console.error('[TV1 ERROR]', e?.stack || e);
    try { await m.react("❌"); } catch {}
    return m.reply(`❌ Gagal kirim view once.\n\n${e?.message || 'Terjadi kesalahan.'}`);
  }
}

export { pluginConfig as config, handler };
