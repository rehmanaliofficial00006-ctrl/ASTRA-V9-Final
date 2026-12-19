// cr: Abdul MD — ported from Elysia Assistant V5 (rich/tetrisrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tetrisrich",
  "command": [
    "tetrisrich"
  ],
  "category": "rich",
  "desc": "Tetris: tombol kontrol layar, ghost piece, level naik, skor terbaik tersimpan",
  "usage": ".tetrisrich",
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
module.exports = __hm.plugin("rich/tetrisrich", __meta)
