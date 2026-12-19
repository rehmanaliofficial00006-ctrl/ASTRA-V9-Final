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
  name: "devcard",
  alias: [],
  category: "maker",
  description: 'Kartu profil Developer',
  usage: '.devcard <teks> | [subteks]',
  example: '.devcard <teks> | [subteks]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {

  const raw = String(m.text || "").trim();
  if (!raw) return m.reply("Masukkan teks!\nContoh: `.devcard Abdul MD`");
  const [title, subtitle] = raw.split("|").map(s => s.trim());
  await m.react?.("🎨").catch(() => {});
  const buf = await renderStyledCard({
    title: title || "ABDUL MD",
    subtitle: subtitle || "",
    badge: 'DEVELOPER',
    bg1: '#0d1117', bg2: '#010409', accent: '#58a6ff', accent2: '#238636',
  });
  await sock.sendMessage(m.chat, { image: buf, caption: `🎨 *DEVELOPER*` }, { quoted: m });
  await m.react?.("✅").catch(() => {});

}

export { pluginConfig as config, handler };
