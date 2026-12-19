/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "faktasains",
  alias: [],
  category: "quotes",
  description: 'Fakta sains menakjubkan',
  usage: '.faktasains',
  example: '.faktasains',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const P=['Cahaya matahari membutuhkan sekitar 8 menit 20 detik untuk sampai ke Bumi.', 'Air panas dalam kondisi tertentu bisa membeku lebih cepat dari air dingin (Efek Mpemba).'];return m.reply(`💬 *${pluginConfig.name.toUpperCase()}*\n\n"${P[Math.floor(Math.random()*P.length)]}"`);
}

export { pluginConfig as config, handler };
