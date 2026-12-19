// winkimg.js — Wink Image Enhancer (Ultra HD via snowping API)
// ============================================================
// Dibuat khusus dengan endpoint API: https://api.snowping.cfd/api/imagehd/winkimg

import axios from "axios";
import FormData from "form-data";

// ============================ KONFIG API ============================

const API_URL = "https://api.snowping.cfd/api/imagehd/winkimg";
const MAX_FILE = 15 * 1024 * 1024; // 15MB max untuk gambar

function withTimeout(promise, ms, label) {
  return Promise.race([
    promise,
    new Promise((_, rej) => setTimeout(() => rej(new Error(label)), ms)),
  ]);
}

// ----------------------------- PUBLIC ------------------------------

/**
 * Enhance gambar jadi HD via snowping winkimg API.
 * @param {Buffer} imageBuffer - isi buffer gambar
 * @param {string} [mime="image/jpeg"] - mimetype gambar
 * @returns {Promise<string>} - url hasil gambar HD
 */
export async function winkImageEnhance(imageBuffer, mime = "image/jpeg") {
  if (!Buffer.isBuffer(imageBuffer) || !imageBuffer.length)
    throw new Error("imageBuffer kosong, sayang.");

  const form = new FormData();
  const ext = mime.split("/")[1] || "jpg";
  form.append("image", imageBuffer, { filename: `image.${ext}`, contentType: mime });

  const res = await axios.post(API_URL, form, {
    headers: {
      ...form.getHeaders(),
      "user-agent": "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36",
      accept: "*/*",
    },
    timeout: 120000,
    validateStatus: () => true,
  });

  if (res.status >= 400) {
    throw new Error(`API error (HTTP ${res.status}): Gagal memproses gambar.`);
  }

  const data = res.data;
  // Menyesuaikan struktur JSON response dari endpoint API
  const resultUrl = data?.url || data?.result || data?.data?.url || data?.data;

  if (!resultUrl || typeof resultUrl !== "string" || !/^https?:/i.test(resultUrl)) {
    throw new Error("Gagal mendapatkan URL hasil gambar HD dari server, sayang.");
  }

  return resultUrl;
}

export default winkImageEnhance;

// ============================= PLUGIN ==============================

const pluginConfig = {
  name: "winkimgv2",
  alias: ["winkimage", "hdimage", "enhancemap","winkv2"],
  category: "tools",
  description: "Tingkatkan kualitas foto atau gambar buram jadi HD pakai Wink AI API, sayang~",
  usage: ".winkimg (reply/kirim foto)",
  example: ".winkimg",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 60,
  energi: 2,
  isEnabled: true,
};

async function handler(m, { sock }) {
  const isImageMsg =
    m.isImage || m.quoted?.isImage || m.quoted?.type === "imageMessage";
  const isImageDoc =
    (m.type === "documentMessage" &&
      /image/i.test(m.mimetype || m.message?.documentMessage?.mimetype || "")) ||
    (m.quoted?.type === "documentMessage" &&
      /image/i.test(m.quoted?.message?.documentMessage?.mimetype || ""));

  if (!isImageMsg && !isImageDoc) {
    return m.reply(
      `✨ *ᴡɪɴᴋ ɪᴍᴀɢᴇ ᴇɴʜᴀɴᴄᴇʀ*\n\n` +
        `> Perjelas foto buram kamu jadi *HD* seketika, sayang~\n\n` +
        `*Cara pakai:*\n` +
        `> Kirim atau reply foto dengan caption \`${m.prefix}${pluginConfig.name}\`\n\n` +
        `⚠️ _Pastikan fotonya jelas dan tidak terlalu besar ya, sayang._`,
    );
  }

  await m.react("🕕");

  let imgBuffer = null;
  let imgMime = "image/jpeg";

  try {
    if (m.quoted?.isMedia) {
      imgBuffer = await withTimeout(
        m.quoted.download(),
        60000,
        "Download foto timeout (60s)",
      ).catch(() => null);
      imgMime = m.quoted.mimetype || "image/jpeg";
    } else if (m.isMedia) {
      imgBuffer = await withTimeout(
        m.download(),
        60000,
        "Download foto timeout (60s)",
      ).catch(() => null);
      imgMime = m.mimetype || "image/jpeg";
    }
  } catch {
    imgBuffer = null;
  }

  if (!Buffer.isBuffer(imgBuffer) || !imgBuffer.length) {
    await m.react("❌");
    return m.reply("❌ Duh, gagal mengunduh fotonya, sayang. Coba kirim ulang ya!");
  }

  if (imgBuffer.length > MAX_FILE) {
    await m.react("❌");
    return m.reply("❌ Ukuran fotonya terlalu besar, sayang. Cari yang di bawah 15MB ya~");
  }

  await m.reply(
    `📸 *ᴘʀᴏsᴇs ᴇɴʜᴀɴᴄᴇ ғᴏᴛᴏ ᴅɪᴍᴜʟᴀɪ*\n\n` +
      `> Fotonya lagi aku percantik dan tajamkan jadi HD khusus buat kamu ✨\n` +
      `> Tunggu sebentar ya sayang, nggak lama kok...`,
  );

  try {
    const resultUrl = await winkImageEnhance(imgBuffer, imgMime);

    const caption = `✨ *ᴡɪɴᴋ ɪᴍᴀɢᴇ sᴇʟᴇsᴀɪ!*\n\n> Fotonya udah makin bening dan HD nih, suka nggak sama hasilnya, sayang? 😍`;
    
    await sock.sendMedia(m.chat, resultUrl, caption, m, {
      type: "image",
      mimetype: "image/jpeg",
    });

    await m.react("✅");
  } catch (err) {
    console.error("[WINK IMAGE ERROR]:", err?.message || err);
    await m.react("❌");
    return m.reply(
      `❌ *Proses enhance foto gagal, sayang:*\n${err?.message || "Terjadi kesalahan internal"}\n\n` +
        `Coba lagi nanti ya — kalau servernya lagi sibuk, jangan marah ke aku ya, cayang~`,
    );
  }
}

export { pluginConfig as config, handler };