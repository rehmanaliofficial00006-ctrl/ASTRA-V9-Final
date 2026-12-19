/**
 * wordwrap — Bungkus teks per N karakter (teks|N)
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "wordwrap",
  alias: ["wrap"],
  category: "tools",
  description: "Bungkus teks per N karakter (teks|N)",
  usage: ".wordwrap <teks>",
  example: ".wordwrap contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => {
    if (!t) return "Format: .wrap teks|40";
    const [txt, n] = t.split("|"); const w = Math.max(10, parseInt(n) || 40);
    return txt.match(new RegExp(`.{1,${w}}`, "g")).join("\n");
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
