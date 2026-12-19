/**
 * cekgenap — Cek genap/ganjil
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "cekgenap",
  alias: ["genapganjil", "genap"],
  category: "tools",
  description: "Cek genap/ganjil",
  usage: ".cekgenap 4",
  example: ".cekgenap 4",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};


async function handler(m, { text }) {
  const n = parseInt(String(text||'').trim());
  if(isNaN(n)) return m.reply('Format: .cekgenap <angka>');
  return m.reply(`🔢 *CEK ANGKA*\n\n${n} adalah *${n%2===0 ? 'GENAP' : 'GANJIL'}*`);
}

export { pluginConfig as config, handler };
