/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
import { runAudioEffect } from "../../src/lib/features/elysia-audiofx.js";
const pluginConfig = {
  name: "fx_helium",
  alias: [],
  category: "audiofx",
  description: 'Efek suara gas Helium',
  usage: '.fx_helium (reply audio)',
  example: '.fx_helium (reply audio)',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await runAudioEffect(m, sock, 'asetrate=44100*1.35,aresample=44100', 'Efek suara gas Helium');
}

export { pluginConfig as config, handler };
