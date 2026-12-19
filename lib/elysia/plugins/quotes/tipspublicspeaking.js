/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Buka presentasi dengan pertanyaan singkat atau fakta menarik untuk mengunci perhatian.",
  "Atur tempo bicara sedikit lebih pelan dan manfaatkan jeda 2 detik di poin penting.",
  "Latih 3 menit pertama sampai hafal di luar kepala agar rasa gugup cepat hilang.",
  "Kontak mata bergantian ke beberapa titik audiens membangun rasa percaya diri."
];

const pluginConfig = {
  name: "tipspublicspeaking",
  alias: [],
  category: "quotes",
  description: "Dapatkan Tips Public Speaking acak setiap hari",
  usage: ".tipspublicspeaking",
  example: ".tipspublicspeaking",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🎤 *TIPS PUBLIC SPEAKING* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
