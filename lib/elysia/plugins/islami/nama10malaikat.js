/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "nama10malaikat",
  alias: [],
  category: "islami",
  description: 'Daftar 10 Malaikat Allah beserta tugasnya',
  usage: '.nama10malaikat',
  example: '.nama10malaikat',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply('🌟 *10 MALAIKAT ALLAH*\\n1. Jibril (Wahyu) | 2. Mikail (Rezeki)\\n3. Israfil (Sangkakala) | 4. Izrail (Mencabut nyawa)\\n5. Munkar & 6. Nakir (Tanya kubur)\\n7. Raqib (Amal baik) | 8. Atid (Amal buruk)\\n9. Malik (Penjaga neraka) | 10. Ridwan (Penjaga surga)');
}

export { pluginConfig as config, handler };
