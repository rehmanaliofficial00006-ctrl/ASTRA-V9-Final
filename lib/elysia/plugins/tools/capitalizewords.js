/**
 * capitalizewords — Kapital huruf pertama seluruh teks
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "capitalizewords",
  alias: ["kapital"],
  category: "tools",
  description: "Kapital huruf pertama seluruh teks",
  usage: ".capitalizewords <teks>",
  example: ".capitalizewords contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : "Kirim teks");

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
