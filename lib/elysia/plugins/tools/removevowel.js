/**
 * removevowel — Hapus huruf vokal dari teks
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "removevowel",
  alias: ["hapusvokal"],
  category: "tools",
  description: "Hapus huruf vokal dari teks",
  usage: ".removevowel <teks>",
  example: ".removevowel contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? t.replace(/[aeiouAEIOU]/g, "") : "Kirim teks");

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
