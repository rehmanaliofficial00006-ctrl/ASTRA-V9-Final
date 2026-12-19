/**
 * hitung-gaji — Estimasi gaji per jam
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "hitung-gaji",
  alias: ["gajiperjam"],
  category: "tools",
  description: "Estimasi gaji per jam",
  usage: ".hitung-gaji",
  example: ".hitung-gaji",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m,{text}){
  const a=String(text||'').split(/\s+/);
  if(a.length<2) return m.reply('Format: .hitung-gaji <gaji_bulanan> <jam_per_bulan>');
  const g=+a[0], j=+a[1];
  if(!g||!j) return m.reply('Angka tidak valid.');
  return m.reply(`💰 *GAJI PER JAM*\n\n• Bulanan: Rp ${g.toLocaleString('id-ID')}\n• Jam/bulan: ${j}\n• Per jam: *Rp ${(g/j).toFixed(0)}*`);
}
export { pluginConfig as config, handler };
