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
  name: "icecard",
  alias: [],
  category: "maker",
  description: 'Kartu teks gaya Es Kristal Biru',
  usage: '.icecard <teks> | [subteks]',
  example: '.icecard <teks> | [subteks]',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {

  const raw = String(m.text || "").trim();
  if (!raw) return m.reply("Masukkan teks!\nContoh: `.icecard Abdul MD`");
  const [title, subtitle] = raw.split("|").map(s => s.trim());
  await m.react?.("🎨").catch(() => {});
  const buf = await renderStyledCard({
    title: title || "ABDUL MD",
    subtitle: subtitle || "",
    badge: 'FROST ICE',
    bg1: '#091c2b', bg2: '#040d17', accent: '#7dd3fc', accent2: '#38bdf8',
  });
  await sock.sendMessage(m.chat, { image: buf, caption: `🎨 *FROST ICE*` }, { quoted: m });
  await m.react?.("✅").catch(() => {});

}

export { pluginConfig as config, handler };
