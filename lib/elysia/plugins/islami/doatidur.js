/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "doatidur",
  alias: [],
  category: "islami",
  description: 'Doa sebelum tidur beserta artinya',
  usage: '.doatidur',
  example: '.doatidur',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🌙 *DOA SEBELUM TIDUR*\\nبِسْمِكَ اللّٰهُمَّ اَحْيَا وَاَمُوْتُ\\n_Bismikallahumma ahyaa wa amuut._\\nArtinya: Dengan nama-Mu ya Allah aku hidup dan aku mati.');
}

export { pluginConfig as config, handler };
