/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "cekmental",
  alias: [],
  category: "fun",
  description: 'Cek kekuatan mental hari ini',
  usage: '.cekmental [nama]',
  example: '.cekmental [nama]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const pct=Math.floor(Math.random()*101);const who=m.text||m.pushName||"Kamu";const bar="█".repeat(Math.round(pct/10))+"░".repeat(10-Math.round(pct/10));return m.reply(`🔮 *${pluginConfig.name.toUpperCase()}*\n> Target: *${who}*\n> Hasil: *${pct}%* \`${bar}\``);
}

export { pluginConfig as config, handler };
