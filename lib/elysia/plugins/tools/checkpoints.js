/**
 * checkpoints — Tambah checkbox tiap baris
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "checkpoints",
  alias: ["checklist"],
  category: "tools",
  description: "Tambah checkbox tiap baris",
  usage: ".checkpoints <teks>",
  example: ".checkpoints contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? t.split("\n").map((l) => `☐ ${l}`).join("\n") : "Kirim teks");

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
