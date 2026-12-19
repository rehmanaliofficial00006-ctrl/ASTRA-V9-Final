// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekpsikopat.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekpsikopat",
  "command": [
    "cekpsikopat",
    "psikopat",
    "psycho"
  ],
  "category": "fun",
  "desc": "Cek tingkat aura psikopat (radar hiburan interaktif)",
  "usage": ".cekpsikopat [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekpsikopat", __meta)
