/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const pluginConfig = {
  name: "buatfaqstore",
  alias: [],
  category: "store",
  description: "Template FAQ toko online siap pakai",
  usage: ".buatfaqstore [nama_toko]",
  example: ".buatfaqstore Arthazy Store",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};
async function handler(m) {
  const toko = (m.text || "").trim() || "Toko Kami";
  return m.reply(
    `✦ 「 ❓ *FAQ ${toko.toUpperCase()}* 」\n\n` +
    `✧ *Q: Apakah barang/layanan ready?*\n  A: Selama katalog aktif, stok ready dan siap proses!\n\n` +
    `✧ *Q: Pembayaran bisa pakai apa?*\n  A: Tersedia QRIS, DANA, OVO, GoPay, dan Transfer Bank.\n\n` +
    `✧ *Q: Berapa lama prosesnya?*\n  A: 1–10 menit setelah bukti transfer diterima.\n\n` +
    `✧ *Q: Ada garansi?*\n  A: Ada! Sesuai ketentuan produk selama tidak melanggar S&K.`
  );
}
export default { config: pluginConfig, handler };
