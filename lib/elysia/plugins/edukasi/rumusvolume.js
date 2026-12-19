/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "rumusvolume",
  alias: [],
  category: "edukasi",
  description: 'Rumus volume bangun ruang',
  usage: '.rumusvolume',
  example: '.rumusvolume',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🧊 *RUMUS VOLUME BANGUN RUANG*\\n• Kubus: s³\\n• Balok: p × l × t\\n• Tabung: π × r² × t\\n• Kerucut: ⅓ × π × r² × t\\n• Bola: ⁴⁄₃ × π × r³');
}

export { pluginConfig as config, handler };
