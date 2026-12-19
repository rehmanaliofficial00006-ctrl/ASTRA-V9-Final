/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Batasi palet warna utama maksimal 2–3 warna agar tampilan tetap harmonis.",
  "Beri ruang kosong (whitespace) yang lega supaya elemen penting lebih menonjol.",
  "Gunakan hierarki ukuran font yang tegas antara judul, subjudul, dan isi.",
  "Pastikan kontras teks dan latar belakang tinggi agar nyaman dibaca di layar HP."
];

const pluginConfig = {
  name: "tipsdesain",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Desain Visual acak setiap hari",
  usage: ".tipsdesain",
  example: ".tipsdesain",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🎨 *TIPS DESAIN VISUAL* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
