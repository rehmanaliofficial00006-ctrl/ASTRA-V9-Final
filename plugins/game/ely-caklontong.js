// cr: Abdul MD — ported from Elysia Assistant V5 (tebak/caklontong.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "caklontong",
  "command": [
    "caklontong",
    "clontong"
  ],
  "category": "game",
  "desc": "Main kuis Cak Lontong berhadiah Koin & EXP",
  "usage": ".caklontong",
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
module.exports = __hm.plugin("tebak/caklontong", __meta)
