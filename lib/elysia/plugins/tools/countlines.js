/**
 * countlines — Hitung jumlah baris
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "countlines",
  alias: ["hitungbaris","linecount"],
  category: "tools",
  description: "Hitung jumlah baris",
  usage: ".countlines <teks>",
  example: ".countlines contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => `Jumlah baris: ${t ? t.split(/\n/).length : 0}`;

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
