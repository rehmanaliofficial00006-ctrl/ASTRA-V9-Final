/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "cekkarakter",
  alias: [],
  category: "fun",
  description: 'Cek archetype karakter anime kamu',
  usage: '.cekkarakter [nama]',
  example: '.cekkarakter [nama]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const P=['Protagonis Pantang Menyerah', 'Strategis Dingin & Cerdas', 'Support Ceria Penghibur Tim', 'Rival Kuat Berkarisma'];const who=m.text||m.pushName||"Kamu";return m.reply(`🎲 *${pluginConfig.name.toUpperCase()}*\n> *${who}*: *${P[Math.floor(Math.random()*P.length)]}*`);
}

export { pluginConfig as config, handler };
