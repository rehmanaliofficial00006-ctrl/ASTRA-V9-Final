/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Sisihkan tabungan di awal saat uang masuk, bukan menunggu sisa di akhir bulan.",
  "Gunakan prinsip 50/30/20: 50% kebutuhan, 30% keinginan, 20% tabungan/investasi.",
  "Tunggu 48 jam sebelum membeli barang non-esensial untuk mencegah belanja impulsif.",
  "Catat pengeluaran kecil harian; kebocoran finansial sering datang dari hal receh."
];

const pluginConfig = {
  name: "tipsnabung",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Menabung & Keuangan acak setiap hari",
  usage: ".tipsnabung",
  example: ".tipsnabung",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 💰 *TIPS MENABUNG & KEUANGAN* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
