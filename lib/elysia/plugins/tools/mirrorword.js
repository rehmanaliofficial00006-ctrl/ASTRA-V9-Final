/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */
const pluginConfig = {
  name: "mirrorword",
  alias: [],
  category: "tools",
  description: 'Gabungkan teks asli dengan cerminannya',
  usage: '.mirrorword',
  example: '.mirrorword',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  if(!m.text)return m.reply("Masukkan teks!");return m.reply(`${m.text} | ${[...m.text].reverse().join("")}`);
}

export { pluginConfig as config, handler };
