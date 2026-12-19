// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/rumusvolume.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rumusvolume",
  "command": [
    "rumusvolume"
  ],
  "category": "study",
  "desc": "Rumus volume bangun ruang",
  "usage": ".rumusvolume",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("edukasi/rumusvolume", __meta)
