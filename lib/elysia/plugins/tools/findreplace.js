/**
 * findreplace — Cari & ganti (format: teks|lama|baru)
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "findreplace",
  alias: ["ganti"],
  category: "tools",
  description: "Cari & ganti (format: teks|lama|baru)",
  usage: ".findreplace <teks>",
  example: ".findreplace contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => {
    if (!t) return "Format: .ganti teks|lama|baru";
    const [txt, a, b] = t.split("|"); return txt.split(a).join(b || "");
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
