/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "randomminuman",
  alias: [],
  category: "fun",
  description: 'Bingung minum apa? Pilih acak!',
  usage: '.randomminuman [nama]',
  example: '.randomminuman [nama]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const P=['Es Kopi Susu Gula Aren', 'Matcha Latte Dingin', 'Es Teh Manis Jumbo', 'Thai Tea Original', 'Jus Alpukat Cokelat', 'Lemon Tea Segar'];const who=m.text||m.pushName||"Kamu";return m.reply(`🎲 *${pluginConfig.name.toUpperCase()}*\n> *${who}*: *${P[Math.floor(Math.random()*P.length)]}*`);
}

export { pluginConfig as config, handler };
