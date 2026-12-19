/**
 * onlynumber — Ambil hanya angka dari teks
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "onlynumber",
  alias: ["angkain"],
  category: "tools",
  description: "Ambil hanya angka dari teks",
  usage: ".onlynumber <teks>",
  example: ".onlynumber contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? (t.match(/\d/g) || []).join("") || "Tidak ada angka" : "Kirim teks");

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
