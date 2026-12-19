/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "3 detik pertama (hook) sangat menentukan apakah penonton lanjut menonton atau scroll.",
  "Fokus pada satu pesan utama per konten agar mudah diingat dan dibagikan.",
  "Konsistensi jadwal upload lebih penting daripada menunggu peralatan mahal.",
  "Akhiri konten dengan ajakan interaksi (CTA) yang ringan dan natural."
];

const pluginConfig = {
  name: "tipscontent",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Konten Kreator acak setiap hari",
  usage: ".tipscontent",
  example: ".tipscontent",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🎬 *TIPS KONTEN KREATOR* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
