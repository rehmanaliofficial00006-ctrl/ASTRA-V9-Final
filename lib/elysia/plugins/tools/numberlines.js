/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */
const pluginConfig = {
  name: "numberlines",
  alias: [],
  category: "tools",
  description: 'Beri nomor otomatis di setiap baris teks',
  usage: '.numberlines',
  example: '.numberlines',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  if(!m.text)return m.reply("Masukkan beberapa baris teks!");return m.reply(m.text.split("\n").filter(Boolean).map((l,i)=>`${i+1}. ${l}`).join("\n"));
}

export { pluginConfig as config, handler };
