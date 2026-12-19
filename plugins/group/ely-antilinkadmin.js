// cr: Abdul MD — ported from Elysia Assistant V5 (group/antilinkadmin.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "antilinkadmin",
  "command": [
    "antilinkadmin",
    "aladmin",
    "antilinkadm",
    "linkadmin"
  ],
  "category": "group",
  "desc": "Atur apakah link dari admin ikut dihapus oleh semua antilink (antilink, antilinkgc, antilinkall)",
  "usage": ".antilinkadmin <on/off>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": true,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("group/antilinkadmin", __meta)
