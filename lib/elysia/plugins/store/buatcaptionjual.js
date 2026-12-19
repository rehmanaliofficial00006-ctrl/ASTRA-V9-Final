/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const pluginConfig = {
  name: "buatcaptionjual",
  alias: [],
  category: "store",
  description: "Generator caption jualan menarik untuk WA Story / IG / TikTok",
  usage: ".buatcaptionjual produk | keunggulan | harga",
  example: ".buatcaptionjual Panel Bot Anti Lag | Uptime 99.9% + Full Support | 10.000",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};
async function handler(m) {
  const [produk, unggul, harga] = (m.text || "").split("|").map(s => (s || "").trim());
  if (!produk) return m.reply("✦ 「 ✍️ *CAPTION JUALAN* 」\n\n✧ Format: *.buatcaptionjual produk | keunggulan | harga*");
  return m.reply(
    `✨ *READY STOCK: ${produk.toUpperCase()}* ✨\n\n` +
    `Kenapa harus pilih produk ini?\n` +
    `✅ ${unggul || "Kualitas terbaik & terpercaya"}\n` +
    `✅ Pelayanan ramah & fast respon\n` +
    `💰 Harga cuma *Rp ${harga || "Hubungi Admin"}*!\n\n` +
    `📩 Yuk amankan sekarang via DM/WhatsApp!\n` +
    `#jualan #promo #trusted #recommended`
  );
}
export default { config: pluginConfig, handler };
