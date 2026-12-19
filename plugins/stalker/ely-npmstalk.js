// cr: Abdul MD — ported from Elysia Assistant V5 (stalker/npmstalk.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "npmstalk",
  "command": [
    "npmstalk",
    "stalknpm",
    "npminfo"
  ],
  "category": "stalker",
  "desc": "Cek informasi paket NPM (versi, author, download mingguan)",
  "usage": ".npmstalk <nama-paket>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("stalker/npmstalk", __meta)
