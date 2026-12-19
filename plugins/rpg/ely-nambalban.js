// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/nambalban.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "nambalban",
  "command": [
    "nambalban"
  ],
  "category": "rpg",
  "desc": "Buka jasa tambal ban, awas ban meledak!",
  "usage": ".nambalban",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 150,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/nambalban", __meta)
