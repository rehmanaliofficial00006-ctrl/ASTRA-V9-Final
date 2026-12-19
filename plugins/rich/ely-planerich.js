// cr: Abdul MD — ported from Elysia Assistant V5 (rich/planerich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "planerich",
  "command": [
    "planerich"
  ],
  "category": "rich",
  "desc": "Terbangkan pesawat hindari rintangan luar angkasa",
  "usage": ".planerich",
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
module.exports = __hm.plugin("rich/planerich", __meta)
