/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Gunakan teknik Pomodoro: fokus 25 menit tanpa distraksi, lalu istirahat 5 menit.",
  "Tulis maksimal 3 prioritas utama setiap pagi sebelum membuka media sosial.",
  "Aturan 2 menit: jika tugas bisa selesai di bawah 2 menit, kerjakan sekarang juga.",
  "Matikan notifikasi yang tidak penting saat sesi deep work."
];

const pluginConfig = {
  name: "tipsproduktif",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Produktivitas acak setiap hari",
  usage: ".tipsproduktif",
  example: ".tipsproduktif",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 ⚡ *TIPS PRODUKTIVITAS* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
