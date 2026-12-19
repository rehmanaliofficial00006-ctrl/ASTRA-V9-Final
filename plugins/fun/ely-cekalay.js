// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekalay.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekalay",
  "command": ["cekalay"],
  "category": "fun",
  "desc": "Cek tingkat kealayan (radar hiburan interaktif)",
  "usage": ".cekalay [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekalay", __meta)
