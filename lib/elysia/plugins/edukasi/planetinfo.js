/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "planetinfo",
  alias: [],
  category: "edukasi",
  description: 'Fakta singkat planet terbesar & terkecil',
  usage: '.planetinfo',
  example: '.planetinfo',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🌌 *INFO PLANET*\\n• Terbesar: Jupiter | Terkecil: Merkurius\\n• Terpanas: Venus | Bercincin indah: Saturnus');
}

export { pluginConfig as config, handler };
