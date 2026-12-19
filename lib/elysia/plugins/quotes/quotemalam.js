/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Malam adalah ruang tenang untuk berdamai dengan hal-hal yang belum selesai hari ini.",
  "Bintang hanya terlihat jelas ketika langit cukup gelap.",
  "Istirahatkan pikiranmu malam ini; esok selalu membawa kesempatan baru.",
  "Heningnya malam sering kali memberi jawaban yang tidak terdengar di riuhnya siang."
];

const pluginConfig = {
  name: "quotemalam",
  alias: [],
  category: "quotes",
  description: "Dapatkan Quote Malam acak setiap hari",
  usage: ".quotemalam",
  example: ".quotemalam",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🌙 *QUOTE MALAM* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
