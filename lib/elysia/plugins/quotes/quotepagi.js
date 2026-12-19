/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Pagi adalah halaman kosong; tuliskan langkah terbaikmu hari ini.",
  "Mulai hari dengan syukur, lanjutkan dengan aksi kecil yang konsisten.",
  "Tidak perlu menunggu sempurna untuk memulai pagi yang produktif.",
  "Energi pagimu menentukan ritme seluruh harimu."
];

const pluginConfig = {
  name: "quotepagi",
  alias: [],
  category: "quotes",
  description: "Dapatkan Quote Semangat Pagi acak setiap hari",
  usage: ".quotepagi",
  example: ".quotepagi",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 ☀️ *QUOTE SEMANGAT PAGI* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
