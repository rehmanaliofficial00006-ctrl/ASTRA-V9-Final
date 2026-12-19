/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Tampilkan foto/preview produk yang jernih dan jujur sesuai kondisi asli.",
  "Balas chat calon pembeli dengan cepat, ramah, dan langsung jawab intinya.",
  "Tunjukkan testimoni nyata agar pembeli baru merasa aman bertransaksi.",
  "Tawarkan paket bundling untuk meningkatkan rata-rata nilai pesanan."
];

const pluginConfig = {
  name: "tipsjualan",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Jualan Online acak setiap hari",
  usage: ".tipsjualan",
  example: ".tipsjualan",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🛍️ *TIPS JUALAN ONLINE* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
