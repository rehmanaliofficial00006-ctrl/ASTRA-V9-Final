/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */
const pluginConfig = {
  name: "uppercase",
  alias: [],
  category: "tools",
  description: 'Ubah seluruh teks jadi HURUF BESAR',
  usage: '.uppercase',
  example: '.uppercase',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  if(!m.text)return m.reply("Masukkan teks!");return m.reply(m.text.toUpperCase());
}

export { pluginConfig as config, handler };
