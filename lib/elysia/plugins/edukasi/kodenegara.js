/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "kodenegara",
  alias: [],
  category: "edukasi",
  description: 'Kode telepon internasional populer',
  usage: '.kodenegara',
  example: '.kodenegara',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('☎️ *KODE NEGARA*\\n• Indonesia: +62 | Malaysia: +60 | Singapura: +65\\n• Jepang: +81 | Korea Selatan: +82 | AS: +1 | Inggris: +44');
}

export { pluginConfig as config, handler };
