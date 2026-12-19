/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

import { getDatabase } from "../../src/lib/data/database.js";

const pluginConfig = {
  name: "panggilarwah",
  alias: [],
  category: "rpg",
  description: "Aktivitas RPG: Panggil Roh Pelindung untuk dapat koin, EXP, dan loot",
  usage: ".panggilarwah",
  example: ".panggilarwah",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 45,
  energi: 1,
  isEnabled: true,
};

async function handler(m) {
  const db = getDatabase();
  db.getUser(m.sender);
  const loots = ["Lonceng Roh", "Bulu Putih", "Cahaya Astral", "Segel Pelindung"];
  const isCrit = Math.random() < 0.2;
  const baseKoin = Math.floor(Math.random() * (1280 - 460 + 1)) + 460;
  const koin = isCrit ? Math.floor(baseKoin * 1.6) : baseKoin;
  const exp = isCrit ? 96 : 64;
  const loot = loots[Math.floor(Math.random() * loots.length)];

  db.updateKoin(m.sender, koin);
  db.updateExp(m.sender, exp);
  const user = db.getUser(m.sender);

  let txt = `✦ 「 👻 *PANGGIL ROH PELINDUNG* 」\n\n`;
  txt += isCrit ? `✧ ✨ *CRITICAL SUCCESS!* Hasil berlipat ganda!\n` : `✧ Aktivitas selesai dengan lancar!\n`;
  txt += `✧ Loot ditemukan : *${loot}*\n`;
  txt += `✧ Koin didapat   : *+${koin.toLocaleString("id-ID")}*\n`;
  txt += `✧ EXP didapat    : *+${exp}*\n`;
  txt += `✧ Saldo Koin     : *${(user.koin || 0).toLocaleString("id-ID")}*`;
  return m.reply(txt);
}

export default { config: pluginConfig, handler };
