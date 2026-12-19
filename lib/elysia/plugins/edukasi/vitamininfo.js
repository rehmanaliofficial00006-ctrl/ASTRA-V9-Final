/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "vitamininfo",
  alias: [],
  category: "edukasi",
  description: 'Fungsi vitamin utama bagi tubuh',
  usage: '.vitamininfo',
  example: '.vitamininfo',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🍊 *INFO VITAMIN*\\n• Vit A: kesehatan mata\\n• Vit B: energi & saraf\\n• Vit C: daya tahan tubuh\\n• Vit D: kekuatan tulang\\n• Vit E: antioksidan kulit\\n• Vit K: pembekuan darah');
}

export { pluginConfig as config, handler };
