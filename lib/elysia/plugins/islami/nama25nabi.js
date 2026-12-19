/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "nama25nabi",
  alias: [],
  category: "islami",
  description: 'Daftar 25 Nabi & Rasul wajib diketahui',
  usage: '.nama25nabi',
  example: '.nama25nabi',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('📜 *25 NABI & RASUL*\\nAdam, Idris, Nuh, Hud, Shaleh, Ibrahim, Luth, Ismail, Ishaq, Yaqub, Yusuf, Ayyub, Syuaib, Musa, Harun, Zulkifli, Daud, Sulaiman, Ilyas, Ilyasa, Yunus, Zakaria, Yahya, Isa, Muhammad SAW.');
}

export { pluginConfig as config, handler };
