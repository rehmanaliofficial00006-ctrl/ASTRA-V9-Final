/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "rata2",
  alias: [],
  category: "kalkulator",
  description: 'Hitung nilai rata-rata dari daftar angka',
  usage: '.rata2',
  example: '.rata2',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const nums=(m.text||"").split(/[\s,]+/).map(Number).filter(n=>!isNaN(n));if(!nums.length)return m.reply("Contoh: .rata2 80 90 85 95");const avg=nums.reduce((a,b)=>a+b,0)/nums.length;return m.reply(`📊 Jumlah data: ${nums.length}\n📈 Rata-rata: *${avg.toFixed(2)}*`);
}

export { pluginConfig as config, handler };
