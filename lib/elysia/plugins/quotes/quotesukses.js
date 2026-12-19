/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Sukses adalah akumulasi dari kebiasaan kecil yang dilakukan setiap hari.",
  "Disiplin mengalahkan motivasi ketika semangat sedang turun.",
  "Orang sukses bukan yang tidak pernah gagal, tapi yang paling cepat belajar dari kegagalan.",
  "Fokus pada progres 1% setiap hari; dalam setahun hasilnya luar biasa."
];

const pluginConfig = {
  name: "quotesukses",
  alias: [],
  category: "quotes",
  description: "Dapatkan Quote Sukses acak setiap hari",
  usage: ".quotesukses",
  example: ".quotesukses",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🏆 *QUOTE SUKSES* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
