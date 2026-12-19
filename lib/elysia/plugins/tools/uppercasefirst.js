/**
 * uppercasefirst — Kapital huruf pertama tiap kata
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "uppercasefirst",
  alias: ["firstup"],
  category: "tools",
  description: "Kapital huruf pertama tiap kata",
  usage: ".uppercasefirst <teks>",
  example: ".uppercasefirst contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? t.replace(/\b\w/g, (c) => c.toUpperCase()) : "Kirim teks");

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
