/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
import { CRYPTO_ASSETS, STOCK_ASSETS, getMarketState, formatPct, sparkline, getUserHoldings, saveUserHoldings, buyAsset, sellAsset } from "../../src/lib/features/elysia-market.js";
import { getDatabase } from "../../src/lib/data/database.js";
const pluginConfig = {
  name: "cryptonews",
  alias: [],
  category: "crypto",
  description: 'Update berita & sentimen pasar Crypto terbaru (memicu tick pasar)',
  usage: '.cryptonews',
  example: '.cryptonews',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {

  const state = getMarketState(true);
  return m.reply(`╭─❖「 📰 *BERITA CRYPTO TERKINI* 」\n│ ${state.news}\n│ _Harga pasar baru saja diperbarui! Cek via \`.cryptomarket\`._\n╰─────────────────────❖`);

}

export { pluginConfig as config, handler };
