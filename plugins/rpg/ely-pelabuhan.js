// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/pelabuhan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pelabuhan",
  "command": [
    "pelabuhan"
  ],
  "category": "rpg",
  "desc": "pelabuhan <command>",
  "usage": ".pelabuhan <command>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/pelabuhan", __meta)
