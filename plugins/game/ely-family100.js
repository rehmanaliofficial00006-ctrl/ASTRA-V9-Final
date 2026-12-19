// cr: Abdul MD — ported from Elysia Assistant V5 (tebak/family100.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "family100",
  "command": ["f100"],
  "category": "game",
  "desc": "Main kuis Family 100 dengan papan jawaban interaktif",
  "usage": ".f100",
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
module.exports = __hm.plugin("tebak/family100", __meta)
