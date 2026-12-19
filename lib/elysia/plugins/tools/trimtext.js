/**
 * trimtext — Hapus spasi berlebih di awal/akhir teks
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "trimtext",
  alias: ["trim"],
  category: "tools",
  description: "Hapus spasi berlebih di awal/akhir teks",
  usage: ".trimtext <teks>",
  example: ".trimtext contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? t.trim() : "Kirim teks setelah perintah");

async function handler(m, { text }) {
  const t = (typeof text === "string" ? text : "").trim();
  try {
    const out = compute(t);
    return m.reply(String(out));
  } catch (e) {
    return m.reply("❌ " + (e && e.message ? e.message : String(e)));
  }
}

export { pluginConfig as config, handler };
