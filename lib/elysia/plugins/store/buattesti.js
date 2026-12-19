/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const pluginConfig = {
  name: "buattesti",
  alias: [],
  category: "store",
  description: "Format pesan testimoni transaksi rapi untuk channel/grup",
  usage: ".buattesti produk | nominal | catatan",
  example: ".buattesti Sewa Bot Permanen | 50000 | Fast respon mantap!",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};
async function handler(m) {
  const [produk, nominal, catatan] = (m.text || "").split("|").map(s => (s || "").trim());
  if (!produk) return m.reply("✦ 「 ⭐ *BUAT TESTIMONI* 」\n\n✧ Format: *.buattesti produk | nominal | catatan*");
  const tgl = new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
  return m.reply(
    `✦ 「 ⭐ *TESTIMONI TRANSAKSI* 」\n\n` +
    `✧ Tanggal : ${tgl}\n` +
    `✧ Produk  : *${produk}*\n` +
    `✧ Nominal : ${nominal || "-"}\n` +
    `✧ Ulasan  : _"${catatan || "Transaksi amanah & cepat!"}"_\n` +
    `✧ Status  : ✅ *DONE & TRUSTED*`
  );
}
export default { config: pluginConfig, handler };
