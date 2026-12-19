/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const pluginConfig = {
  name: "openstore",
  alias: ["bukatoko"],
  category: "store",
  description: "Buka toko (buka chat grup & kirim pengumuman toko buka)",
  usage: ".openstore [pesan]",
  example: ".openstore Open order hari ini sampai jam 22.00!",
  isOwner: false, isPremium: false, isGroup: true, isPrivate: false,
  isAdmin: true, isBotAdmin: true, cooldown: 5, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await sock.groupSettingUpdate(m.chat, "not_announcement").catch(() => {});
  const note = (m.text || "").trim() || "Silakan kirim pesanan atau ketik *.liststore* untuk melihat katalog!";
  const jam = new Date().toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });
  return m.reply(
    `╭─❖「 🟢 *STORE OPEN* 」\n` +
    `│ 🕒 Waktu : ${jam} WIB\n` +
    `│ 💬 Info  : ${note}\n` +
    `╰─────────────────────❖`
  );
}

export default { config: pluginConfig, handler };
