// cr: Abdul MD — ported from Elysia Assistant V5 (tebak/tebakkalimat.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tebakkalimat",
  "command": [
    "tebakkalimat",
    "tkalimat",
    "peribahasa"
  ],
  "category": "game",
  "desc": "Main kuis Tebak Kalimat berhadiah Koin & EXP",
  "usage": ".tebakkalimat",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tebak/tebakkalimat", __meta)
