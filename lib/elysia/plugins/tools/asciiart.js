/**
 * asciiart — Buat ASCII art nama sederhana
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "asciiart",
  alias: ["asciiname"],
  category: "tools",
  description: "Buat ASCII art nama sederhana",
  usage: ".asciiart <teks>",
  example: ".asciiart contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? `\n╔══════════════════╗\n║  ${t.padEnd(14)}  ║\n╚══════════════════╝` : "Kirim teks");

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
