/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "golongandarah",
  alias: [],
  category: "edukasi",
  description: 'Info kecocokan donor golongan darah',
  usage: '.golongandarah',
  example: '.golongandarah',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🩸 *GOLONGAN DARAH*\\n• O: donor universal (sel darah merah)\\n• AB: penerima universal\\n• A: terima dari A & O\\n• B: terima dari B & O');
}

export { pluginConfig as config, handler };
