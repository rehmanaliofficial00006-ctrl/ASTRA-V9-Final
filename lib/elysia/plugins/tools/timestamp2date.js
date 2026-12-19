/**
 * timestamp2date — Konversi unix timestamp ke tanggal
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "timestamp2date",
  alias: ["ts2date"],
  category: "tools",
  description: "Konversi unix timestamp ke tanggal",
  usage: ".timestamp2date <teks>",
  example: ".timestamp2date contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => {
    const n = parseInt(t); if (isNaN(n)) return "Format: .ts2date 1700000000";
    return `📅 ${new Date(n * 1000).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })}`;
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
