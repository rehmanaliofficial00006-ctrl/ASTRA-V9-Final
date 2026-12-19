// cr: Abdul MD — ported from Elysia Assistant V5 (tebak/susunkata.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "susunkata",
  "command": ["skata"],
  "category": "game",
  "desc": "Main kuis Susun Kata berhadiah Koin & EXP",
  "usage": ".skata",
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
module.exports = __hm.plugin("tebak/susunkata", __meta)
