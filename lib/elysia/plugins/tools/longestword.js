/**
 * longestword — Cari kata terpanjang
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "longestword",
  alias: ["kukata"],
  category: "tools",
  description: "Cari kata terpanjang",
  usage: ".longestword <teks>",
  example: ".longestword contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => {
    if (!t) return "Kirim teks";
    const w = t.split(/\s+/); const longest = w.reduce((a, b) => b.length > a.length ? b : a, "");
    return `Kata terpanjang: *${longest}* (${longest.length} huruf)`;
  };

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
