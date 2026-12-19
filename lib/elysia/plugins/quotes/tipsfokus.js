/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Kerjakan satu tugas sampai tuntas (single-tasking) daripada multitasking.",
  "Rapikan meja kerja dan tutup tab browser yang tidak relevan.",
  "Minum segelas air putih dan lakukan peregangan ringan saat fokus mulai buyar.",
  "Pecah tugas besar menjadi langkah kecil yang jelas."
];

const pluginConfig = {
  name: "tipsfokus",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Meningkatkan Fokus acak setiap hari",
  usage: ".tipsfokus",
  example: ".tipsfokus",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🎯 *TIPS MENINGKATKAN FOKUS* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
