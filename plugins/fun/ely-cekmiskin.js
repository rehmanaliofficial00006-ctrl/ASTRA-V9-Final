// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekmiskin.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekmiskin",
  "command": [
    "cekmiskin"
  ],
  "category": "fun",
  "desc": "Cek tingkat kemiskinan (radar hiburan interaktif)",
  "usage": ".cekmiskin [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekmiskin", __meta)
