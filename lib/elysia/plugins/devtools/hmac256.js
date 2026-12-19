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
  name: "hmac256",
  alias: [],
  category: "devtools",
  description: 'Buat HMAC-SHA256 (format: secret|teks)',
  usage: '.hmac256 <input>',
  example: '.hmac256 <input>',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const [k,...r]=String(m.text||"").split("|");if(!k||!r.length)return m.reply("Format: .hmac256 secret|teks");return m.reply(`🔐 *HMAC-SHA256:*\n\`${crypto.createHmac("sha256",k).update(r.join("|")).digest("hex")}\``);
}

export { pluginConfig as config, handler };
