/**
 * hexdecode — Decode heksadesimal ke teks
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "hexdecode",
  alias: ["fromhex"],
  category: "tools",
  description: "Decode heksadesimal ke teks",
  usage: ".hexdecode <teks>",
  example: ".hexdecode contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => {
    if (!t) return "Kirim string heksa (pisah spasi)";
    try { return t.split(/\s+/).map((h) => String.fromCharCode(parseInt(h, 16))).join(""); } catch { return "Heksa tidak valid"; }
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
