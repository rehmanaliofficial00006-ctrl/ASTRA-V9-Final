/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Dokumentasikan setiap pencapaian dan proyekmu ke dalam portofolio rapi.",
  "Bangun relasi tulus dengan membantu orang lain sebelum meminta bantuan.",
  "Pelajari satu skill baru yang relevan setiap kuartal agar tetap kompetitif.",
  "Minta feedback secara rutin untuk mempercepat perkembangan diri."
];

const pluginConfig = {
  name: "tipskarier",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Pengembangan Karier acak setiap hari",
  usage: ".tipskarier",
  example: ".tipskarier",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🚀 *TIPS PENGEMBANGAN KARIER* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
