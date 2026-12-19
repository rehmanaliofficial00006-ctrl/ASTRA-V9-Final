/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "pilihacak",
  alias: [],
  category: "fun",
  description: 'Pilih 1 opsi secara acak (.pilihacak kopi|teh|susu)',
  usage: '.pilihacak opsi1|opsi2|opsi3',
  example: '.pilihacak opsi1|opsi2|opsi3',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {

  const opts = String(m.text || "").split("|").map(s => s.trim()).filter(Boolean);
  if (opts.length < 2) return m.reply("Pisahkan pilihan dengan `|`\nContoh: `.pilihacak Bakso|Mie Ayam|Sate`");
  return m.reply(`🎲 *PILIHAN TERPILIH:*\n> *${opts[Math.floor(Math.random() * opts.length)]}*`);

}

export { pluginConfig as config, handler };
