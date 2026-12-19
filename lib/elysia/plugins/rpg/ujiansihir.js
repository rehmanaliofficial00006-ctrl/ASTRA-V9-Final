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
  name: "ujiansihir",
  alias: [],
  category: "rpg",
  description: "Aktivitas RPG: Ujian Akademi Sihir untuk dapat koin, EXP, dan loot",
  usage: ".ujiansihir",
  example: ".ujiansihir",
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
  const loots = ["Tongkat Kristal", "Ijazah Sihir", "Batu Mana", "Jubah Akademi"];
  const isCrit = Math.random() < 0.2;
  const baseKoin = Math.floor(Math.random() * (1250 - 440 + 1)) + 440;
  const koin = isCrit ? Math.floor(baseKoin * 1.6) : baseKoin;
  const exp = isCrit ? 102 : 68;
  const loot = loots[Math.floor(Math.random() * loots.length)];

  db.updateKoin(m.sender, koin);
  db.updateExp(m.sender, exp);
  const user = db.getUser(m.sender);

  let txt = `✦ 「 🪄 *UJIAN AKADEMI SIHIR* 」\n\n`;
  txt += isCrit ? `✧ ✨ *CRITICAL SUCCESS!* Hasil berlipat ganda!\n` : `✧ Aktivitas selesai dengan lancar!\n`;
  txt += `✧ Loot ditemukan : *${loot}*\n`;
  txt += `✧ Koin didapat   : *+${koin.toLocaleString("id-ID")}*\n`;
  txt += `✧ EXP didapat    : *+${exp}*\n`;
  txt += `✧ Saldo Koin     : *${(user.koin || 0).toLocaleString("id-ID")}*`;
  return m.reply(txt);
}

export default { config: pluginConfig, handler };
