/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "byteconv",
  alias: [],
  category: "kalkulator",
  description: 'Konversi ukuran file MB ke KB/GB',
  usage: '.byteconv',
  example: '.byteconv',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const v=Number(m.text);if(!v)return m.reply("Contoh: .byteconv 1024 (dalam MB)");return m.reply(`💾 *${v} MB* = *${(v*1024).toLocaleString("id-ID")} KB* | *${(v/1024).toFixed(3)} GB*`);
}

export { pluginConfig as config, handler };
