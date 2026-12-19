/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "namaclan",
  alias: [],
  category: "fun",
  description: 'Generate ide nama Clan esports',
  usage: '.namaclan [nama]',
  example: '.namaclan [nama]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const P=['NOVA X', 'AETHER', 'KRYPTON', 'VALKYRIE', 'ZENITH'];const who=m.text||m.pushName||"Kamu";return m.reply(`🎲 *${pluginConfig.name.toUpperCase()}*\n> *${who}*: *${P[Math.floor(Math.random()*P.length)]}*`);
}

export { pluginConfig as config, handler };
