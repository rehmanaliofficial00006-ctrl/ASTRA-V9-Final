/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Beri nama variabel dan fungsi yang jelas mendeskripsikan tujuannya.",
  "Pisahkan fungsi panjang menjadi modul kecil yang masing-masing punya satu tanggung jawab.",
  "Selalu tangani error (try/catch) di operasi jaringan dan baca/tulis file.",
  "Commit perubahan kecil secara berkala dengan pesan yang jelas."
];

const pluginConfig = {
  name: "tipscoding",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Coding Bersih acak setiap hari",
  usage: ".tipscoding",
  example: ".tipscoding",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🧩 *TIPS CODING BERSIH* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
