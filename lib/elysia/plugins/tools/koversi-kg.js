/**
 * koversi-kg — Konversi kg ke pon
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "koversi-kg",
  alias: ["kgtopound"],
  category: "tools",
  description: "Konversi kg ke pon",
  usage: ".koversi-kg 10",
  example: ".koversi-kg 10",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};


async function handler(m, { text }) {
  const kg = parseFloat(String(text||'').trim());
  if(isNaN(kg)) return m.reply('Format: .koversi-kg <kg>');
  const lb = kg * 2.20462;
  return m.reply(`⚖️ *KONVERSI BERAT*\n\n${kg} kg = *${lb.toFixed(2)} lb*`);
}

export { pluginConfig as config, handler };
