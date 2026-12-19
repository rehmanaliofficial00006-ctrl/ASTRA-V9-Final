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
  name: "animequotev3",
  alias: [],
  category: "maker",
  description: 'Kartu kutipan gaya Anime',
  usage: '.animequote <teks> | [subteks]',
  example: '.animequote <teks> | [subteks]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {

  const raw = String(m.text || "").trim();
  if (!raw) return m.reply("Masukkan teks!\nContoh: `.animequote Abdul MD`");
  const [title, subtitle] = raw.split("|").map(s => s.trim());
  await m.react?.("🎨").catch(() => {});
  const buf = await renderStyledCard({
    title: title || "ABDUL MD",
    subtitle: subtitle || "",
    badge: 'ANIME QUOTE',
    bg1: '#211030', bg2: '#0e0717', accent: '#f472b6', accent2: '#c084fc',
  });
  await sock.sendMessage(m.chat, { image: buf, caption: `🎨 *ANIME QUOTE*` }, { quoted: m });
  await m.react?.("✅").catch(() => {});

}

export { pluginConfig as config, handler };
