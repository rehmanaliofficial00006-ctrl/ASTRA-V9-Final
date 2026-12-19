/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const pluginConfig = {
  name: "buatperaturanstore",
  alias: [],
  category: "store",
  description: "Template peraturan order, pembayaran, dan garansi toko",
  usage: ".buatperaturanstore [nama_toko]",
  example: ".buatperaturanstore Arthazy Store",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};
async function handler(m) {
  const toko = (m.text || "").trim() || "Toko Kami";
  return m.reply(
    `✦ 「 📜 *ATURAN ORDER — ${toko.toUpperCase()}* 」\n\n` +
    `1. No hit & run. Pastikan fix order sebelum meminta nomor pembayaran.\n` +
    `2. Wajib kirim bukti transfer valid agar pesanan diproses.\n` +
    `3. Pesanan diproses sesuai urutan antrian.\n` +
    `4. Garansi hangus jika kesalahan berasal dari kelalaian pembeli.\n` +
    `5. Membeli berarti menyetujui seluruh syarat & ketentuan.`
  );
}
export default { config: pluginConfig, handler };
