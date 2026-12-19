/**
 * ke-bawah — Ubah teks jadi lowercase
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "ke-bawah",
  alias: ['lowercase'],
  category: "tools",
  description: "Ubah teks jadi lowercase",
  usage: ".ke-bawah HALO",
  example: ".ke-bawah HALO DUNIA",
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
  if(!t) return m.reply('Format: .ke-bawah <teks>');
  return m.reply(`🔡 *LOWERCASE*\n\n*${t.toLowerCase()}*`);
}

export { pluginConfig as config, handler };
