/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "zakatmal",
  alias: [],
  category: "islami",
  description: 'Kalkulator Zakat Mal 2.5% (.zakatmal total_harta)',
  usage: '.zakatmal',
  example: '.zakatmal',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const h=Number(m.text);if(!h)return m.reply("Format: .zakatmal <total_harta>");return m.reply(`💰 *ZAKAT MAL (2.5%)*\n• Total Harta: Rp${h.toLocaleString("id-ID")}\n• Zakat (2.5%): *Rp${Math.round(h*0.025).toLocaleString("id-ID")}*`);
}

export { pluginConfig as config, handler };
