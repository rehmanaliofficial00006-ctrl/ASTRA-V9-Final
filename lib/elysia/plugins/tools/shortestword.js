/**
 * shortestword — Cari kata terpendek
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "shortestword",
  alias: ["pkkata"],
  category: "tools",
  description: "Cari kata terpendek",
  usage: ".shortestword <teks>",
  example: ".shortestword contoh",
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
    const w = t.split(/\s+/).filter(Boolean); if (!w.length) return "Tidak ada kata";
    const shortest = w.reduce((a, b) => b.length < a.length ? b : a, w[0]);
    return `Kata terpendek: *${shortest}* (${shortest.length} huruf)`;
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
