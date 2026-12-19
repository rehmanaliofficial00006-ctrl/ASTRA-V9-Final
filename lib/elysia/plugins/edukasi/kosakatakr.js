/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "kosakatakr",
  alias: [],
  category: "edukasi",
  description: 'Kosakata bahasa Korea sehari-hari',
  usage: '.kosakatakr',
  example: '.kosakatakr',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🇰🇷 *KOSAKATA KOREA*\\n• Annyeonghaseyo: Halo | Gamsahamnida: Terima kasih\\n• Fighting: Semangat | Saranghae: Aku sayang kamu');
}

export { pluginConfig as config, handler };
