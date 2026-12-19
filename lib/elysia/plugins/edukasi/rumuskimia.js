/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "rumuskimia",
  alias: [],
  category: "edukasi",
  description: 'Kumpulan rumus dasar Kimia',
  usage: '.rumuskimia',
  example: '.rumuskimia',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🧪 *RUMUS DASAR KIMIA*\\n• Mol: n = m / Mr\\n• Molaritas: M = n / V\\n• Pengenceran: M1·V1 = M2·V2\\n• Gas Ideal: P·V = n·R·T\\n• pH = -log [H⁺]');
}

export { pluginConfig as config, handler };
