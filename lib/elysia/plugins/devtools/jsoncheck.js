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
  name: "jsoncheck",
  alias: [],
  category: "devtools",
  description: 'Validasi sintaks JSON',
  usage: '.jsoncheck <input>',
  example: '.jsoncheck <input>',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  try{const o=JSON.parse(m.text);return m.reply(`✅ JSON Valid! Tipe: *${Array.isArray(o)?"Array":typeof o}*`);}catch(e){return m.reply(`❌ JSON Error: ${e.message}`);}
}

export { pluginConfig as config, handler };
