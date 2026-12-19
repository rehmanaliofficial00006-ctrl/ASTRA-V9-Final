// cr: Abdul MD — ported from Elysia Assistant V5 (rich/wordlerich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "wordlerich",
  "command": [
    "wordlerich"
  ],
  "category": "rich",
  "desc": "Tebak kata 5 huruf bahasa Indonesia, kata harian & acak",
  "usage": ".wordlerich",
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
module.exports = __hm.plugin("rich/wordlerich", __meta)
