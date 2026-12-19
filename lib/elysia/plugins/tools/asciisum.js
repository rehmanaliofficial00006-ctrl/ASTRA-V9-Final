/**
 * asciisum — Jumlahkan nilai ASCII tiap karakter
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "asciisum",
  alias: ["sumascii"],
  category: "tools",
  description: "Jumlahkan nilai ASCII tiap karakter",
  usage: ".asciisum <teks>",
  example: ".asciisum contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => `Total ASCII: ${t ? [...t].reduce((s, c) => s + c.charCodeAt(0), 0) : 0}`;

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
