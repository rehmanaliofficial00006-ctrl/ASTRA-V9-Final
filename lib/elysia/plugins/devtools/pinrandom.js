/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
import crypto from "node:crypto";
const pluginConfig = {
  name: "pinrandom",
  alias: [],
  category: "devtools",
  description: 'Generate PIN angka acak',
  usage: '.pinrandom <input>',
  example: '.pinrandom <input>',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const len=Math.min(16,Math.max(4,parseInt(m.text,10)||6));return m.reply(`🔢 *PIN:* \`${Array.from({length:len},()=>crypto.randomInt(0,10)).join("")}\``);
}

export { pluginConfig as config, handler };
