/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Cinta yang dewasa adalah memilih untuk tetap memahami bahkan di hari-hari sulit.",
  "Perhatian kecil yang tulus lebih berharga daripada janji besar tanpa bukti.",
  "Saling mendukung untuk bertumbuh adalah bentuk kasih sayang yang paling indah.",
  "Cinta bukan tentang memiliki, melainkan saling menjaga kepercayaan."
];

const pluginConfig = {
  name: "quotecinta",
  alias: [],
  category: "quotes",
  description: "Dapatkan Quote Cinta acak setiap hari",
  usage: ".quotecinta",
  example: ".quotecinta",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 💖 *QUOTE CINTA* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
