/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "rumusluas",
  alias: [],
  category: "edukasi",
  description: 'Rumus luas bangun datar',
  usage: '.rumusluas',
  example: '.rumusluas',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('📏 *RUMUS LUAS BANGUN DATAR*\\n• Persegi: s × s\\n• Persegi Panjang: p × l\\n• Segitiga: ½ × a × t\\n• Lingkaran: π × r²\\n• Trapesium: ½ × (a+b) × t');
}

export { pluginConfig as config, handler };
