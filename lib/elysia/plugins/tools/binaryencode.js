/**
 * binaryencode — Encode teks ke biner
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "binaryencode",
  alias: ["tobinary"],
  category: "tools",
  description: "Encode teks ke biner",
  usage: ".binaryencode <teks>",
  example: ".binaryencode contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? [...t].map((c) => c.charCodeAt(0).toString(2).padStart(8, "0")).join(" ") : "Kirim teks");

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
