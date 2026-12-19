/**
 * koversi-celcius — Konversi Celcius ke Fahrenheit
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "koversi-celcius",
  alias: ["celfar", "tofahrenheit"],
  category: "tools",
  description: "Konversi Celcius ke Fahrenheit",
  usage: ".koversi-celcius 30",
  example: ".koversi-celcius 30",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};


async function handler(m, { text }) {
  const c = parseFloat(String(text||'').trim());
  if(isNaN(c)) return m.reply('Format: .koversi-celcius <suhu>');
  const f = (c*9/5)+32;
  return m.reply(`🌡️ *KONVERSI SUHU*\n\n${c}°C = *${f.toFixed(1)}°F*`);
}

export { pluginConfig as config, handler };
