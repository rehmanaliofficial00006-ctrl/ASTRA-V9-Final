/**
 * wordfreq — Frekuensi kemunculan tiap kata
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "wordfreq",
  alias: ["frekuensi"],
  category: "tools",
  description: "Frekuensi kemunculan tiap kata",
  usage: ".wordfreq <teks>",
  example: ".wordfreq contoh",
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
    const f = {}; t.toLowerCase().split(/\s+/).forEach((w) => f[w] = (f[w] || 0) + 1);
    return Object.entries(f).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([k, v]) => `${k}: ${v}`).join("\n");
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
