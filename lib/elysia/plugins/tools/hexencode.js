/**
 * hexencode — Encode teks ke heksadesimal
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "hexencode",
  alias: ["tohex"],
  category: "tools",
  description: "Encode teks ke heksadesimal",
  usage: ".hexencode <teks>",
  example: ".hexencode contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? [...t].map((c) => c.charCodeAt(0).toString(16)).join(" ") : "Kirim teks");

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
