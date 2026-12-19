/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Kurangi paparan layar biru 30–60 menit sebelum waktu tidur.",
  "Usahakan jam tidur dan bangun konsisten setiap hari, termasuk akhir pekan.",
  "Hindari kafein minimal 6 jam sebelum tidur agar siklus tidur nyenyak.",
  "Buat kamar sedikit lebih sejuk dan redup untuk membantu produksi melatonin."
];

const pluginConfig = {
  name: "tipstidur",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Tidur Berkualitas acak setiap hari",
  usage: ".tipstidur",
  example: ".tipstidur",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 😴 *TIPS TIDUR BERKUALITAS* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
