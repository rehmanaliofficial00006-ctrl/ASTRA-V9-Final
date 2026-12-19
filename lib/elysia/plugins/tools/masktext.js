/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */
const pluginConfig = {
  name: "masktext",
  alias: [],
  category: "tools",
  description: 'Sensor sebagian huruf di teks',
  usage: '.masktext',
  example: '.masktext',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  if(!m.text)return m.reply("Masukkan teks!");return m.reply(m.text.split(/\s+/).map(w=>w.length<=2?w:w[0]+"*".repeat(w.length-2)+w[w.length-1]).join(" "));
}

export { pluginConfig as config, handler };
