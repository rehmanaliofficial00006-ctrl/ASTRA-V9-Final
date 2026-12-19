// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/blautojpm.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "blautojpm",
  "command": [
    "blautojpm",
    "blacklistautojpm",
    "autojpmbl",
    "listblautojpm"
  ],
  "category": "owner",
  "desc": "Fitur jpm blautojpm",
  "usage": ".blautojpm",
  "owner": true,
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
module.exports = __hm.plugin("jpm/blautojpm", __meta)
