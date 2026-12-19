/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */

const pluginConfig = {
  name: "tekslebay",
  alias: ["mocktext"],
  category: "tools",
  description: "Ubah teks menjadi gaya huruf besar-kecil bergantian (sPoNgEbOb)",
  usage: ".tekslebay <teks>",
  example: ".tekslebay halo semua apa kabar",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};
async function handler(m) {
  const txt = (m.text || m.quoted?.body || "").trim();
  if (!txt) return m.reply("✦ 「 🤪 *TEKS LEBAY* 」\n\n✧ Format: *.tekslebay <teks>*");
  const out = Array.from(txt).map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join("");
  return m.reply(out);
}
export default { config: pluginConfig, handler };
