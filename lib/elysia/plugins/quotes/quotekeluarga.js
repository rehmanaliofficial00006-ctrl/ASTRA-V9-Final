/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Keluarga adalah tempat pulang terbaik, sejauh apa pun langkah membawamu pergi.",
  "Waktu berkualitas bersama keluarga adalah investasi yang tidak pernah merugi.",
  "Doa orang tua adalah kekuatan paling sunyi yang selalu menjaga langkah kita.",
  "Rumah bukan sekadar bangunan, melainkan orang-orang yang menunggumu pulang."
];

const pluginConfig = {
  name: "quotekeluarga",
  alias: [],
  category: "quotes",
  description: "Dapatkan Quote Keluarga acak setiap hari",
  usage: ".quotekeluarga",
  example: ".quotekeluarga",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🏡 *QUOTE KELUARGA* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
