/**
 * leetdecode — Decode leetspeak kasar (4321->aeil)
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "leetdecode",
  alias: ["leetd"],
  category: "tools",
  description: "Decode leetspeak kasar (4321->aeil)",
  usage: ".leetdecode <teks>",
  example: ".leetdecode contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? t.replace(/[431057]/g, (c) => ({4:"a",3:"e",1:"i",0:"o",5:"s",7:"t"}[c])) : "Kirim teks");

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
