/**
 * ★sreact — jadikan sticker sebagai "anotasi" nempel di pesan
 * Konversi dari paste Nixellv2: "sticker annotation (11)"
 * (messageAssociation associationType 11 = STICKER_ANNOTATION)
 *
 * Cara pakai:
 *   1. Reply pesan yang mau dianotasi
 *   2. Sambil reply itu, KIRIM STICKER (bukan teks) dengan caption: ★sreact
 *   → sticker muncul menempel di pesan target, bukan sebagai pesan biasa
 *
 * Sticker-nya gak di-upload ulang — field media (url/mediaKey/directPath)
 * dari sticker asli dipakai ulang langsung.
 */

import { generateWAMessageFromContent } from "@whiskeysockets/baileys";

const pluginConfig = {
  name: "sreact",
  alias: ["stickerreact", "anotasi", "sannot"],
  category: "tools",
  description: "Tempelkan sticker sebagai anotasi di pesan yang di-reply",
  usage: ".sreact (reply pesan + kirim sticker dengan caption ini)",
  example: ".sreact",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 1,
  isEnabled: true,
};

async function handler(m, { conn, sock }) {
  const cli = conn || sock || m.sock;
  if (!cli) return m.reply("⚠️ Socket gak tersedia.");

  try {
    /* sticker harus nempel di pesan command ini sendiri */
    const stc =
      m.message?.stickerMessage ||
      m.msg?.stickerMessage ||
      null;

    if (!stc) {
      return m.reply(
        "Cara pakai:\n1. *Reply* pesan yang mau dianotasi\n2. Kirim *sticker* dengan caption *★sreact*\n\nSticker-nya harus nyatu sama pesan command ini.",
      );
    }
    if (!m.quoted) {
      return m.reply("Reply dulu pesan yang mau ditempeli sticker-nya, baru kirim sticker + caption ★sreact.");
    }

    const parent = {
      remoteJid: m.chat,
      fromMe: false,
      id: m.quoted.id || m.quoted.key?.id,
      participant: m.quoted.sender || m.quoted.key?.participant || undefined,
    };

    const content = {
      messageContextInfo: {
        messageAssociation: {
          associationType: 11, // STICKER_ANNOTATION
          parentMessageKey: parent,
        },
      },
      stickerMessage: {
        url: stc.url,
        fileSha256: stc.fileSha256,
        fileEncSha256: stc.fileEncSha256,
        mediaKey: stc.mediaKey,
        mimetype: stc.mimetype,
        directPath: stc.directPath,
        fileLength: stc.fileLength,
        isAnimated: !!stc.isAnimated,
        ...(stc.mediaKeyTimestamp ? { mediaKeyTimestamp: stc.mediaKeyTimestamp } : {}),
        ...(stc.isLottie !== undefined ? { isLottie: stc.isLottie } : {}),
      },
    };

    const msg = await generateWAMessageFromContent(m.chat, content, {
      userJid: cli.user?.id,
    });
    await cli.relayMessage(m.chat, msg.message, { messageId: msg.key.id });
    return true;
  } catch (e) {
    console.error("[sreact]", e);
    return m.reply("⚠️ *sreact error:* " + (e?.message || e));
  }
}

export { pluginConfig as config, handler };
export default { config: pluginConfig, handler };