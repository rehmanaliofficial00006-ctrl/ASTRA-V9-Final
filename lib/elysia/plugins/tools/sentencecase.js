/**
 * sentencecase — Ubah teks jadi sentence case
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "sentencecase",
  alias: ["kalimat"],
  category: "tools",
  description: "Ubah teks jadi sentence case",
  usage: ".sentencecase <teks>",
  example: ".sentencecase contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? t.toLowerCase().replace(/(^\w|\.\s+\w)/g, (c) => c.toUpperCase()) : "Kirim teks");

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
