/**
 * binarydecode — Decode biner ke teks
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "binarydecode",
  alias: ["frombinary"],
  category: "tools",
  description: "Decode biner ke teks",
  usage: ".binarydecode <teks>",
  example: ".binarydecode contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => {
    if (!t) return "Kirim string biner (pisah spasi)";
    try { return t.split(/\s+/).map((b) => String.fromCharCode(parseInt(b, 2))).join(""); } catch { return "Biner tidak valid"; }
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
