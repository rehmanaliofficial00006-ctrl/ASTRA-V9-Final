/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "istilahit",
  alias: [],
  category: "edukasi",
  description: 'Istilah penting dunia IT & Pemrograman',
  usage: '.istilahit',
  example: '.istilahit',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('💻 *ISTILAH IT*\\n• API: penghubung antar aplikasi\\n• Frontend: tampilan pengguna | Backend: logika server\\n• Database: penyimpanan data terstruktur');
}

export { pluginConfig as config, handler };
