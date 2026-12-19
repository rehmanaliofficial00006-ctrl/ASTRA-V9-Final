// cr: Abdul MD — ported from Elysia Assistant V5 (rich/typingrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "typingrich",
  "command": [
    "typingrich"
  ],
  "category": "rich",
  "desc": "Tes kecepatan mengetik (WPM & akurasi), mode 30/60 detik",
  "usage": ".typingrich",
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
module.exports = __hm.plugin("rich/typingrich", __meta)
