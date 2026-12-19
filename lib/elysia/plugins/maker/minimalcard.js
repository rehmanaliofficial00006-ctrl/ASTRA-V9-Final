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
  name: "minimalcard",
  alias: [],
  category: "maker",
  description: 'Kartu teks gaya Minimalis Gelap',
  usage: '.minimalcard <teks> | [subteks]',
  example: '.minimalcard <teks> | [subteks]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {

  const raw = String(m.text || "").trim();
  if (!raw) return m.reply("Masukkan teks!\nContoh: `.minimalcard Abdul MD`");
  const [title, subtitle] = raw.split("|").map(s => s.trim());
  await m.react?.("🎨").catch(() => {});
  const buf = await renderStyledCard({
    title: title || "ABDUL MD",
    subtitle: subtitle || "",
    badge: 'MINIMAL',
    bg1: '#18181b', bg2: '#09090b', accent: '#e4e4e7', accent2: '#a1a1aa',
  });
  await sock.sendMessage(m.chat, { image: buf, caption: `🎨 *MINIMAL*` }, { quoted: m });
  await m.react?.("✅").catch(() => {});

}

export { pluginConfig as config, handler };
