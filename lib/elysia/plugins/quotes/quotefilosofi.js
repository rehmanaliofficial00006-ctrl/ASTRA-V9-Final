/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const LIST = [
  "Mengenal diri sendiri adalah awal dari segala kebijaksanaan. — Aristoteles",
  "Hidup yang tidak direfleksikan akan berlalu begitu saja tanpa arah.",
  "Pikiran yang tenang melihat solusi; pikiran yang panik hanya melihat rintangan.",
  "Kebahagiaan bergantung pada kualitas pikiran kita sendiri."
];

const pluginConfig = {
  name: "quotefilosofi",
  alias: [],
  category: "quotes",
  description: "Dapatkan Quote Filosofi acak setiap hari",
  usage: ".quotefilosofi",
  example: ".quotefilosofi",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m) {
  const pick = LIST[Math.floor(Math.random() * LIST.length)];
  return m.reply(`✦ 「 🦉 *QUOTE FILOSOFI* 」\n\n_"${pick}"_`);
}

export default { config: pluginConfig, handler };
