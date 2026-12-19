// cr: Abdul MD
// rpg/phonix — ek file: metadata + code feature (gabungan se engine7/plugins/rpg/phonix.js)
const __hm = require("../../lib/adapter/e7.js")
const __meta = {
  "name": "fightphonix",
  "command": [
    "fightphonix"
  ],
  "category": "rpg",
  "desc": "Abdul MD Feature",
  "usage": "",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/rpg").split('\\').join('/')
module.exports = __hm.plugin("rpg/phonix", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/phonix.js'
  const __hmExports = {};
  const FEATURE_CREDIT = "Feature By: Abdul MD\nFeature SC Bot Abdul MD 👑";
  
  
  const pluginConfig = {
    name: "fightphonix",
    alias: [],
    category: "rpg",
    description: "Abdul MD Feature",
    usage: "",
    example: "",
    isOwner: false,
    isPremium: false,
    isGroup: true,
    isPrivate: false,
    cooldown: 3,
    energi: 1,
    isEnabled: true,
  };
  
  async function handler(m, params) {
    return require('./phonix-x').run({
      ...params, command:'phonix', from:m.chat, sender:m.sender, body:params.prefix+'phonix',
      msg:params.msg, isGroup:true
    })
  }
  Object.defineProperty(__hmExports, "handler", { enumerable: true, get: () => handler });
  return __hmExports
})
