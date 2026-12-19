/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "airharian",
  alias: [],
  category: "kalkulator",
  description: 'Hitung kebutuhan minum air per hari (.airharian berat_kg)',
  usage: '.airharian',
  example: '.airharian',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const w=Number(m.text);if(!w)return m.reply("Format: .airharian <berat_kg>");return m.reply(`💧 Kebutuhan air harian: *${(w*0.035).toFixed(2)} liter/hari*`);
}

export { pluginConfig as config, handler };
