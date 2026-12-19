/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "hurufkorea",
  alias: [],
  category: "edukasi",
  description: 'Pengenalan vokal dasar Hangul Korea',
  usage: '.hurufkorea',
  example: '.hurufkorea',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🇰🇷 *VOKAL HANGUL*\\nㅏ(a) ㅓ(eo) ㅗ(o) ㅜ(u) ㅡ(eu) ㅣ(i)');
}

export { pluginConfig as config, handler };
