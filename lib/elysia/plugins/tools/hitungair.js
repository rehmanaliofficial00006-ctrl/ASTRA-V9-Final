/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */

const pluginConfig = {
  name: "hitungair",
  alias: [],
  category: "tools",
  description: "Hitung estimasi kebutuhan minum air putih harian dari berat badan",
  usage: ".hitungair <berat_kg>",
  example: ".hitungair 60",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};
async function handler(m) {
  const w = parseFloat((m.text || "").trim());
  if (!w || w <= 0) return m.reply("✦ 「 💧 *KEBUTUHAN AIR HARIAN* 」\n\n✧ Format: *.hitungair <berat_kg>*");
  const liter = (w * 0.035).toFixed(2);
  const gelas = Math.ceil((w * 35) / 250);
  return m.reply(`✦ 「 💧 *TARGET MINUM HARIAN* 」\n\n✧ Berat Badan : ${w} kg\n✧ Kebutuhan   : *${liter} liter/hari* (±${gelas} gelas 250ml)`);
}
export default { config: pluginConfig, handler };
