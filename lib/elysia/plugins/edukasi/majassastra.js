/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "majassastra",
  alias: [],
  category: "edukasi",
  description: 'Jenis-jenis Majas dalam Bahasa Indonesia',
  usage: '.majassastra',
  example: '.majassastra',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('✍️ *MAJAS POPULER*\\n• Personifikasi: benda mati seolah hidup\\n• Hiperbola: melebih-lebihkan\\n• Metafora: perbandingan langsung\\n• Ironi: sindiran halus');
}

export { pluginConfig as config, handler };
