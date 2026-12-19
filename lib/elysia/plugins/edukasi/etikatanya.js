/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "etikatanya",
  alias: [],
  category: "edukasi",
  description: 'Panduan etika bertanya yang baik di grup/forum',
  usage: '.etikatanya',
  example: '.etikatanya',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🤝 *ETIKA BERTANYA*\\n1. Sapa singkat & langsung ke inti\\n2. Sertakan detail error/screenshot\\n3. Ucapkan terima kasih setelah dibantu');
}

export { pluginConfig as config, handler };
