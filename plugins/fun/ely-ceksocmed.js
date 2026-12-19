// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksocmed.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksocmed",
  "command": [
    "ceksocmed",
    "sosmed",
    "medsos"
  ],
  "category": "fun",
  "desc": "Cek tingkat kecanduan sosmed (radar hiburan interaktif)",
  "usage": ".ceksocmed [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksocmed", __meta)
