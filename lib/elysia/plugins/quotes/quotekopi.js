/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Kopi pahit pun tetap dinikmati, karena hidup tidak selalu harus manis untuk terasa nikmat.",
  "Ide besar sering lahir dari secangkir kopi hangat dan pikiran yang tenang.",
  "Seduh perlahan, nikmati prosesnya, seperti membangun mimpi dari nol.",
  "Satu tegukan kopi, seribu semangat untuk menuntaskan tugas hari ini."
];

const pluginConfig = {
  name: "quotekopi",
  alias: [],
  category: "quotes",
  description: "Dapatkan Quote Kopi acak setiap hari",
  usage: ".quotekopi",
  example: ".quotekopi",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 ☕ *QUOTE KOPI* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
