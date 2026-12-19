/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "untung",
  alias: [],
  category: "kalkulator",
  description: 'Hitung margin keuntungan (.untung modal jual)',
  usage: '.untung',
  example: '.untung',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const [a,b]=(m.text||"").split(/\s+/).map(Number);if(!a||!b)return m.reply("Format: .untung <modal> <harga_jual>");const u=b-a;return m.reply(`💰 Laba: *Rp${u.toLocaleString("id-ID")}* (${((u/a)*100).toFixed(1)}%)`);
}

export { pluginConfig as config, handler };
