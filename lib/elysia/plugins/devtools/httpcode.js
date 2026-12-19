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
  name: "httpcode",
  alias: [],
  category: "devtools",
  description: 'Cek arti kode status HTTP (200, 404, 500, dll)',
  usage: '.httpcode <input>',
  example: '.httpcode <input>',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const C={200:"OK",201:"Created",204:"No Content",301:"Moved Permanently",302:"Found",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",429:"Too Many Requests",500:"Internal Server Error",502:"Bad Gateway",503:"Service Unavailable",504:"Gateway Timeout"};const k=String(m.text||"").trim();return m.reply(C[k]?`🌐 *HTTP ${k}:* ${C[k]}`:"Contoh: .httpcode 404");
}

export { pluginConfig as config, handler };
