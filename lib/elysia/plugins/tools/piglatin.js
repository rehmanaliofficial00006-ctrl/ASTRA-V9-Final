/**
 * piglatin — Ubah teks jadi Pig Latin
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "piglatin",
  alias: ["pig"],
  category: "tools",
  description: "Ubah teks jadi Pig Latin",
  usage: ".piglatin <teks>",
  example: ".piglatin contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? t.split(" ").map((w) => /^[aeiou]/i.test(w) ? w + "yay" : w.replace(/^([^aeiou]+)(.*)/i, "$2$1ay")).join(" ") : "Kirim teks");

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
