/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const pluginConfig = {
  name: "hitungstok",
  alias: [],
  category: "store",
  description: "Estimasi berapa hari stok habis dan titik restock (reorder point)",
  usage: ".hitungstok <sisa_stok> <rata_jual_per_hari> [lead_time_hari]",
  example: ".hitungstok 120 8 5",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};
async function handler(m) {
  const [stok, jual, leadRaw] = (m.text || "").trim().split(/\s+/).map(Number);
  const lead = !isNaN(leadRaw) && leadRaw > 0 ? leadRaw : 3;
  if (isNaN(stok) || !jual || jual <= 0) {
    return m.reply("✦ 「 📦 *ESTIMASI STOK* 」\n\n✧ Format: *.hitungstok <stok> <jual_per_hari> [lead_time_hari]*");
  }
  const hari = stok / jual;
  const rop = Math.ceil(jual * lead * 1.25);
  return m.reply(
    `✦ 「 📦 *ANALISIS STOK* 」\n\n` +
    `✧ Stok Saat Ini : ${stok} pcs\n` +
    `✧ Penjualan/Hari: ${jual} pcs\n` +
    `✧ Est. Habis    : *${hari.toFixed(1)} hari*\n` +
    `✧ Reorder Point : *${rop} pcs* (mulai restock saat sisa ${rop} pcs)`
  );
}
export default { config: pluginConfig, handler };
