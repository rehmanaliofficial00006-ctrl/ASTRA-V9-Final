/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Sibuk memperbaiki diri jauh lebih elegan daripada sibuk mengomentari hidup orang lain.",
  "Janji manis tanpa aksi cuma bikin diabetes, bukan solusi.",
  "Kalau tidak bisa membantu mempermudah, minimal jangan ikut mempersulit.",
  "Diam bukan berarti tidak tahu, hanya memilih mana yang layak ditanggapi."
];

const pluginConfig = {
  name: "quotesindiran",
  alias: [],
  category: "quotes",
  description: "Dapatkan Quote Sindiran Halus acak setiap hari",
  usage: ".quotesindiran",
  example: ".quotesindiran",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 😏 *QUOTE SINDIRAN HALUS* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
