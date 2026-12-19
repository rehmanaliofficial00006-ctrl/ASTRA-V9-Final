/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "tatasurya",
  alias: [],
  category: "edukasi",
  description: 'Urutan 8 planet di Tata Surya',
  usage: '.tatasurya',
  example: '.tatasurya',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🪐 *8 PLANET TATA SURYA*\\n1. Merkurius 2. Venus 3. Bumi 4. Mars\\n5. Jupiter 6. Saturnus 7. Uranus 8. Neptunus');
}

export { pluginConfig as config, handler };
