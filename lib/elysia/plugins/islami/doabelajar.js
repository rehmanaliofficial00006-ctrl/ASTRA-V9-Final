/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "doabelajar",
  alias: [],
  category: "islami",
  description: 'Doa sebelum belajar beserta artinya',
  usage: '.doabelajar',
  example: '.doabelajar',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply("📖 *DOA SEBELUM BELAJAR*\\nرَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا\\n_Rabbi zidnii 'ilmaa warzuqnii fahmaa._\\nArtinya: Ya Tuhanku, tambahkanlah kepadaku ilmu dan berilah aku pemahaman yang baik.");
}

export { pluginConfig as config, handler };
