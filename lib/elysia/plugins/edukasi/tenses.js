/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "tenses",
  alias: [],
  category: "edukasi",
  description: 'Ringkasan tenses bahasa Inggris',
  usage: '.tenses',
  example: '.tenses',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🇬🇧 *TENSES DASAR*\\n• Simple Present: S + V1(s/es)\\n• Present Continuous: S + am/is/are + V-ing\\n• Simple Past: S + V2\\n• Simple Future: S + will + V1');
}

export { pluginConfig as config, handler };
