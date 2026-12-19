// cr: Abdul MD — ported from Elysia Assistant V5 (rich/kniferich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kniferich",
  "command": [
    "kniferich",
    "knifehit",
    "lemparpisau"
  ],
  "category": "rich",
  "desc": "Lempar pisau ke papan kayu berputar tanpa menabrak pisau lain",
  "usage": ".kniferich",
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
module.exports = __hm.plugin("rich/kniferich", __meta)
