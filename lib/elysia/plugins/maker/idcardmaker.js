/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
import { renderStyledCard } from "../../src/lib/features/elysia-cardmaker.js";
const pluginConfig = {
  name: "idcardmaker",
  alias: [],
  category: "maker",
  description: 'Kartu identitas gaya modern',
  usage: '.idcardmaker <teks> | [subteks]',
  example: '.idcardmaker <teks> | [subteks]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {

  const raw = String(m.text || "").trim();
  if (!raw) return m.reply("Masukkan teks!\nContoh: `.idcardmaker Abdul MD`");
  const [title, subtitle] = raw.split("|").map(s => s.trim());
  await m.react?.("🎨").catch(() => {});
  const buf = await renderStyledCard({
    title: title || "ABDUL MD",
    subtitle: subtitle || "",
    badge: 'ID CARD',
    bg1: '#0d1f26', bg2: '#050d12', accent: '#2dd4bf', accent2: '#0ea5e9',
  });
  await sock.sendMessage(m.chat, { image: buf, caption: `🎨 *ID CARD*` }, { quoted: m });
  await m.react?.("✅").catch(() => {});

}

export { pluginConfig as config, handler };
