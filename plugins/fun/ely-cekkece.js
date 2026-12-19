// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekkece.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekkece",
  "command": ["cekkece", "kece"],
  "category": "fun",
  "desc": "Cek tingkat kekecean (radar hiburan interaktif)",
  "usage": ".cekkece [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekkece", __meta)
