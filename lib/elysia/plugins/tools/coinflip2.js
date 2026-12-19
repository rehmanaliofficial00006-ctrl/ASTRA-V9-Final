/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */
const pluginConfig = {
  name: "coinflip2",
  alias: [],
  category: "tools",
  description: 'Lempar koin Kepala / Ekor',
  usage: '.coinflip2',
  example: '.coinflip2',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  return m.reply(`🪙 Hasil lempar koin: *${Math.random()<0.5?"KEPALA (HEADS)":"EKOR (TAILS)"}*`);
}

export { pluginConfig as config, handler };
