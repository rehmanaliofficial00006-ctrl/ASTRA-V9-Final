/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "roasting",
  alias: [],
  category: "fun",
  description: 'Roasting ringan bercanda buat teman',
  usage: '.roasting [nama]',
  example: '.roasting [nama]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const P=['Gaya udah kayak bos besar, saldo masih nunggu gajian.', 'Online 24 jam tapi balas chat 3 hari kemudian.', 'Katanya mau tidur cepat, jam 2 pagi masih scroll reels.'];const who=m.text||m.pushName||"Kamu";return m.reply(`🎲 *${pluginConfig.name.toUpperCase()}*\n> *${who}*: *${P[Math.floor(Math.random()*P.length)]}*`);
}

export { pluginConfig as config, handler };
