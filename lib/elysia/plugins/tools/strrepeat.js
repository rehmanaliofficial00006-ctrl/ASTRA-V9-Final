/**
 * strrepeat — Ulangi string n kali (teks|n)
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "strrepeat",
  alias: ["repeatstr"],
  category: "tools",
  description: "Ulangi string n kali (teks|n)",
  usage: ".strrepeat <teks>",
  example: ".strrepeat contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => {
    if (!t) return "Format: .repeatstr hai|3";
    const [s, n] = t.split("|"); const c = Math.min(parseInt(n) || 1, 50);
    return s.repeat(c);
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
