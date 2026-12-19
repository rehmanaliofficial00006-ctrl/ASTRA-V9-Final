// cr: Abdul MD — ported from Elysia Assistant V5 (owner/setcooldown.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "setcooldown",
  "command": [
    "setcooldown",
    "setcoldown",
    "setcd",
    "coldown"
  ],
  "category": "owner",
  "desc": "Atur durasi & aktif/nonaktifkan global cooldown per-user",
  "usage": ".setcoldown <detik> | .cooldown <on/off>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("owner/setcooldown", __meta)
