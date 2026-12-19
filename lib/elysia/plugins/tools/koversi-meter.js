/**
 * koversi-meter — Konversi meter ke kaki
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "koversi-meter",
  alias: ["mtoft"],
  category: "tools",
  description: "Konversi meter ke kaki",
  usage: ".koversi-meter 10",
  example: ".koversi-meter 10",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};


async function handler(m, { text }) {
  const meter = parseFloat(String(text||'').trim());
  if(isNaN(meter)) return m.reply('Format: .koversi-meter <meter>');
  const ft = meter * 3.28084;
  return m.reply(`📏 *KONVERSI PANJANG*\n\n${meter} m = *${ft.toFixed(2)} ft*`);
}

export { pluginConfig as config, handler };
