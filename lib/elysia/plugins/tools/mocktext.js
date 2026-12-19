/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */
const pluginConfig = {
  name: "mocktext",
  alias: [],
  category: "tools",
  description: 'Ubah teks jadi gaya AlAy sElAnG-sElInG',
  usage: '.mocktext',
  example: '.mocktext',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  if(!m.text)return m.reply("Masukkan teks!");return m.reply([...m.text].map((c,i)=>i%2?c.toUpperCase():c.toLowerCase()).join(""));
}

export { pluginConfig as config, handler };
