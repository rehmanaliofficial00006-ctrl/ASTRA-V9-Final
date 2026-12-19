/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */

const MAP = { A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."," ":"/" };
const pluginConfig = {
  name: "morseencode",
  alias: ["tomorse"],
  category: "tools",
  description: "Ubah teks biasa menjadi sandi Morse",
  usage: ".morseencode <teks>",
  example: ".morseencode ELYSIA",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};
async function handler(m) {
  const txt = (m.text || m.quoted?.body || "").trim().toUpperCase();
  if (!txt) return m.reply("✦ 「 📡 *MORSE ENCODE* 」\n\n✧ Format: *.morseencode <teks>*");
  const res = Array.from(txt).map(c => MAP[c] || c).join(" ");
  return m.reply(`✦ 「 📡 *SANDI MORSE* 」\n\n\`${res}\``);
}
export default { config: pluginConfig, handler };
