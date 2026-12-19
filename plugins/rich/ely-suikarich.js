// cr: Abdul MD — ported from Elysia Assistant V5 (rich/suikarich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "suikarich",
  "command": [
    "suikarich",
    "suika",
    "fruitmerge"
  ],
  "category": "rich",
  "desc": "Jatuhkan & gabungkan buah yang sama hingga jadi Semangka!",
  "usage": ".suikarich",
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
module.exports = __hm.plugin("rich/suikarich", __meta)
