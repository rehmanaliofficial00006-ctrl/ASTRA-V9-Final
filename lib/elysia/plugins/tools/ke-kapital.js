/**
 * ke-kapital — Ubah teks jadi KAPITAL
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "ke-kapital",
  alias: ['uppercase', 'kapital'],
  category: "tools",
  description: "Ubah teks jadi KAPITAL",
  usage: ".ke-kapital halo",
  example: ".ke-kapital halo",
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
  if(!t) return m.reply('Format: .ke-kapital <teks>');
  return m.reply(`🔤 *KAPITAL*\n\n*${t.toUpperCase()}*`);
}

export { pluginConfig as config, handler };
