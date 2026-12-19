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
  name: "fx_demon",
  alias: [],
  category: "audiofx",
  description: 'Efek suara Demon gelap',
  usage: '.fx_demon (reply audio)',
  example: '.fx_demon (reply audio)',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await runAudioEffect(m, sock, 'asetrate=44100*0.68,aresample=44100,aecho=0.8:0.88:40:0.4', 'Efek suara Demon gelap');
}

export { pluginConfig as config, handler };
