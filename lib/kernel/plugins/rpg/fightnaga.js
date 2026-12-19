// cr: Abdul MD
import { adapt } from '../../lib/engine/plugins.js'
let handler = async (m, { conn, usedPrefix, participants }) => {
conn.level = global.kdb.data.users[m.sender]
  conn.fightnaga = conn.fightnaga ? conn.fightnaga : {}
  const delay = time => new Promise(res=>setTimeout(res,time));

  if (typeof conn.fightnaga[m.sender] != "undefined" && conn.fightnaga[m.sender] == true) return m.reply(`*Nahi sakta hai kar raha hai battle ⚔️ kyunke Arena jo aap miliki istemal hota hai ke liye fight pet mu yg doosra.*`)

  const players = global.kdb.data.users
  const level = id => Math.max(0, Number(players[id]?.naga) || 0)
  const users = participants.map(u => u.id).filter(id => id && id !== m.sender && level(id) > 0)
  if (!level(m.sender)) return m.reply('Aap ko pehle naga pet chahiye.')
  if (!users.length) return m.reply('Group mein koi eligible opponent nahi mila.')
  const lawan = users[Math.floor(users.length * Math.random())]
  let lamaPertarungan = Acakin(8,20)

  m.reply(`*Pet Aap* (🐉Dragon ${global.kdb.data.users[m.sender].naga}) ⚔️menantang 🐉naganya *${conn.getName(lawan)}* (🐉Dragon ${global.kdb.data.users[lawan].naga}) dobara berkelahi.\n\nWait karein ${lamaPertarungan} minute dobara aur dekhein kaun yg jeet gaye🎮.`)

  conn.fightnaga[m.sender] = true

  try {
  await delay(1000 * 60 * lamaPertarungan)

  let alasanKalah = ['Naikin lagi levelnya😐','Cupu','Kam hebat','Ampas Petnya','Pet gembel']
  let alasanMenang = ['Hebat','Pro','Ganas Pet','Legend Pet','Bohot Pro','Rajin Ngasi Makan Pet']

  const mine = level(m.sender), opponent = level(lawan)
  const chance = mine / (mine + opponent || 1)
  let pointPemain = 0, pointLawan = 0
  for (let i = 0; i < 10; i++) {
    if (Math.random() < chance) pointPemain++
    else pointLawan++
  }

  if (pointPemain > pointLawan){
    let hadiah = (pointPemain - pointLawan) * 20000
    global.kdb.data.users[m.sender].money += hadiah
    global.kdb.data.users[m.sender].tiketcoin += 1
    m.reply(`*${conn.getName(m.sender)}* [${pointPemain * 10}] - [${pointLawan * 10}] *${conn.getName(lawan)}*\n\n*Pet🐉Aap* (Dragon ${global.kdb.data.users[m.sender].naga}) Jeet gaye melawan 🐉naganya *${conn.getName(lawan)}* (Dragon ${global.kdb.data.users[lawan].naga}) kyunke Dragon🐉aap ${alasanMenang[Acakin(0,alasanMenang.length-1)]}\n\nReward Rp. ${hadiah.toLocaleString()}\n+1 Tiketcoin`)
  }else if (pointPemain < pointLawan){
    let denda = (pointLawan - pointPemain) * 100000
    global.kdb.data.users[m.sender].money -= denda
    global.kdb.data.users[m.sender].tiketcoin += 1
    m.reply(`*${conn.getName(m.sender)}* [${pointPemain * 10}] - [${pointLawan * 10}] *${conn.getName(lawan)}*\n\n*Pet🐉Aap* (Dragon ${global.kdb.data.users[m.sender].naga}) Haar gaye melawan 🐉naganya *${conn.getName(lawan)}* (Dragon ${global.kdb.data.users[lawan].naga}) kyunke pet aap ${alasanKalah[Acakin(0,alasanKalah.length-1)]}\n\nMoney aap kam ho gaya Rp. ${denda.toLocaleString()}\n+1 Tiketcoin`)
  }else {
    m.reply(`*${conn.getName(m.sender)}* [${pointPemain * 10}] - [${pointLawan * 10}] *${conn.getName(lawan)}*\n\nResult imbang bhai, ga mila kya kya 😂`)
  }

  } finally { delete conn.fightnaga[m.sender] }
}
handler.help = ['fightnaga']
handler.tags = ['rpg']
handler.command = /^(fightnaga)$/i
handler.limit = true
handler.group = true

export default adapt(handler, { category: 'rpg' })
function Acakin(min,max){
  min = Math.ceil(min)
  max = Math.floor(max)
  return Math.floor(Math.random()*(max-min+1)) + min
}
