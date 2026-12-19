/**
 * onlyletter — Ambil hanya huruf dari teks
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "onlyletter",
  alias: ["hurufin"],
  category: "tools",
  description: "Ambil hanya huruf dari teks",
  usage: ".onlyletter <teks>",
  example: ".onlyletter contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? (t.match(/[a-zA-Z]/g) || []).join("") || "Tidak ada huruf" : "Kirim teks");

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
