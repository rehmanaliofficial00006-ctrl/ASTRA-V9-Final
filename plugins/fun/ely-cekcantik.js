// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekcantik.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekcantik",
  "command": [
    "cekcantik",
    "cantik"
  ],
  "category": "fun",
  "desc": "Cek tingkat kecantikan (radar hiburan interaktif)",
  "usage": ".cekcantik [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekcantik", __meta)
