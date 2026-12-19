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
  name: "fx_phaser",
  alias: [],
  category: "audiofx",
  description: 'Efek gitar/vokal Phaser',
  usage: '.fx_phaser (reply audio)',
  example: '.fx_phaser (reply audio)',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await runAudioEffect(m, sock, 'aphaser=in_gain=0.4', 'Efek gitar/vokal Phaser');
}

export { pluginConfig as config, handler };
