/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "pujian",
  alias: [],
  category: "fun",
  description: 'Berikan pujian tulus & penyemangat',
  usage: '.pujian [nama]',
  example: '.pujian [nama]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const P=['Kamu keren banget sudah bertahan dan terus berusaha sampai hari ini!', 'Kehadiranmu selalu bikin suasana jadi lebih hidup!', 'Kreativitas dan semangatmu patut diacungi jempol!'];const who=m.text||m.pushName||"Kamu";return m.reply(`🎲 *${pluginConfig.name.toUpperCase()}*\n> *${who}*: *${P[Math.floor(Math.random()*P.length)]}*`);
}

export { pluginConfig as config, handler };
