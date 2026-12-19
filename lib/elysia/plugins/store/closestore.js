/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */

const pluginConfig = {
  name: "closestore",
  alias: ["tutuptoko"],
  category: "store",
  description: "Tutup toko (tutup chat grup & kirim pengumuman toko tutup)",
  usage: ".closestore [pesan]",
  example: ".closestore Toko tutup dulu, buka lagi besok pagi!",
  isOwner: false, isPremium: false, isGroup: true, isPrivate: false,
  isAdmin: true, isBotAdmin: true, cooldown: 5, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await sock.groupSettingUpdate(m.chat, "announcement").catch(() => {});
  const note = (m.text || "").trim() || "Terima kasih yang sudah order hari ini, sampai jumpa besok!";
  const jam = new Date().toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });
  return m.reply(
    `╭─❖「 🔴 *STORE CLOSED* 」\n` +
    `│ 🕒 Waktu : ${jam} WIB\n` +
    `│ 💬 Info  : ${note}\n` +
    `╰─────────────────────❖`
  );
}

export default { config: pluginConfig, handler };
