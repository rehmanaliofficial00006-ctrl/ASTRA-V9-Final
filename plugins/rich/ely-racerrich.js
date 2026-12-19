// cr: Abdul MD — ported from Elysia Assistant V5 (rich/racerrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "racerrich",
  "command": [
    "racerrich",
    "balaprich",
    "carracer"
  ],
  "category": "rich",
  "desc": "Balap mobil 3 jalur hindari lalu lintas dan kumpulkan koin turbo",
  "usage": ".racerrich",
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
module.exports = __hm.plugin("rich/racerrich", __meta)
