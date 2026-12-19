/**
 * hitungangka — Hitung angka di teks
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "hitungangka",
  alias: ["angkacount"],
  category: "tools",
  description: "Hitung angka di teks",
  usage: ".hitungangka halo123",
  example: ".hitungangka halo123",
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
  if(!t) return m.reply('Format: .hitungangka <teks>');
  const n = (t.match(/[0-9]/g)||[]).length;
  return m.reply(`🔢 *HITUNG ANGKA*\n\nTeks: ${t}\nTotal angka: *${n}*`);
}

export { pluginConfig as config, handler };
