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
  name: "cryptoclaim",
  alias: [],
  category: "crypto",
  description: 'Tarik hasil staking Crypto beserta bunga 5%',
  usage: '.cryptoclaim',
  example: '.cryptoclaim',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {

  const state = getMarketState();
  const h = getUserHoldings(m.sender);
  const entries = Object.entries(h.staked || {});
  if (!entries.length) return m.reply("🔒 Kamu belum memiliki aset Crypto yang sedang di-stake.");
  const db = getDatabase();
  let bonus = 0;
  for (const [sym, st] of entries) {
    const price = state.crypto[sym]?.price || 1000;
    bonus += Math.round(st.qty * price * 0.05);
    const cur = h.crypto[sym] || { qty: 0, avgPrice: price };
    cur.qty += st.qty;
    h.crypto[sym] = cur;
  }
  h.staked = {};
  saveUserHoldings(m.sender, h);
  db.updateKoin(m.sender, bonus);
  return m.reply(`🎉 *STAKING DIKLAIM!*\n> Semua aset dikembalikan ke dompet + bonus bunga *+Rp${bonus.toLocaleString("id-ID")} Koin*!`);

}

export { pluginConfig as config, handler };
