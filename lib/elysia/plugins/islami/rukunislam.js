/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "rukunislam",
  alias: [],
  category: "islami",
  description: 'Daftar 5 Rukun Islam',
  usage: '.rukunislam',
  example: '.rukunislam',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🕌 *5 RUKUN ISLAM*\\n1. Mengucap dua kalimat syahadat\\n2. Mendirikan sholat 5 waktu\\n3. Menunaikan zakat\\n4. Berpuasa di bulan Ramadhan\\n5. Menunaikan ibadah haji bagi yang mampu');
}

export { pluginConfig as config, handler };
