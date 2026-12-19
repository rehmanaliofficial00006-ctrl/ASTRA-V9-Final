/**
 * balikkata — Balik kata per huruf
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "balikkata",
  alias: ['reverseword'],
  category: "tools",
  description: "Balik kata per huruf",
  usage: ".balikkata halo",
  example: ".balikkata halo dunia",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};


async function handler(m, { text }) {
  const t = String(text||'').trim();
  if(!t) return m.reply('Format: .balikkata <teks>');
  const r = t.split('').reverse().join('');
  return m.reply(`🔁 *BALIK KATA*\n\nAsli: ${t}\nHasil: *${r}*`);
}

export { pluginConfig as config, handler };
