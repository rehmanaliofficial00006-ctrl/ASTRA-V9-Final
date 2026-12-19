/**
 * countunique — Hitung kata unik
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "countunique",
  alias: ["unik"],
  category: "tools",
  description: "Hitung kata unik",
  usage: ".countunique <teks>",
  example: ".countunique contoh",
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
    const w = t.toLowerCase().split(/\s+/); return `Kata unik: ${new Set(w).size} dari ${w.length}`;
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
