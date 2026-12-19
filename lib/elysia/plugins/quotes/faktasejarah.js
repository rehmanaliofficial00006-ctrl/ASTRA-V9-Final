/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "faktasejarah",
  alias: [],
  category: "quotes",
  description: 'Fakta sejarah dunia & Nusantara',
  usage: '.faktasejarah',
  example: '.faktasejarah',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const P=['Candi Borobudur dibangun pada abad ke-8 hingga ke-9 pada masa Dinasti Syailendra.', 'Perpustakaan tertua yang masih beroperasi adalah Al-Qarawiyyin di Maroko (859 M).'];return m.reply(`💬 *${pluginConfig.name.toUpperCase()}*\n\n"${P[Math.floor(Math.random()*P.length)]}"`);
}

export { pluginConfig as config, handler };
