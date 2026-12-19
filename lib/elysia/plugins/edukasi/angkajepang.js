/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "angkajepang",
  alias: [],
  category: "edukasi",
  description: 'Angka 1–10 dalam Bahasa Jepang',
  usage: '.angkajepang',
  example: '.angkajepang',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🇯🇵 *ANGKA JEPANG 1-10*\\n1: Ichi | 2: Ni | 3: San | 4: Yon | 5: Go\\n6: Roku | 7: Nana | 8: Hachi | 9: Kyuu | 10: Juu');
}

export { pluginConfig as config, handler };
