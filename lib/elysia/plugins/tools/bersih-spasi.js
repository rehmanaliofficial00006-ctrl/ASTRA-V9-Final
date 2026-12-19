/**
 * bersih-spasi — Bersihkan spasi ganda
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "bersih-spasi",
  alias: ['trimspaces'],
  category: "tools",
  description: "Bersihkan spasi ganda",
  usage: ".bersih-spasi halo  dunia",
  example: ".bersih-spasi halo  dunia",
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
  if(!t) return m.reply('Format: .bersih-spasi <teks>');
  const r = t.replace(/\s+/g,' ');
  return m.reply(`🧹 *BERSIH SPASI*\n\n*${r}*`);
}

export { pluginConfig as config, handler };
