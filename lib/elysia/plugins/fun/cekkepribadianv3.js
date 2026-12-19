/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "cekkepribadianv3",
  alias: [],
  category: "fun",
  description: 'Cek sifat unik acak',
  usage: '.cekkepribadian [nama]',
  example: '.cekkepribadian [nama]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const P=['Tenang & misterius', 'Humoria & pencair suasana', 'Perfeksionis & rapi', 'Santai tapi jenius', 'Penuh empati & hangat'];const who=m.text||m.pushName||"Kamu";return m.reply(`🎲 *${pluginConfig.name.toUpperCase()}*\n> *${who}*: *${P[Math.floor(Math.random()*P.length)]}*`);
}

export { pluginConfig as config, handler };
