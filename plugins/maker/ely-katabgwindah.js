// cr: Abdul MD — ported from Elysia Assistant V5 (maker/katabgwindah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "katabgwindah",
  "command": ["katabgwindah2","katawindah2"],
  "category": "maker",
  "desc": "Tulis teks di atas gambar sticky-note",
  "usage": ".katabgwindah <teks>",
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
module.exports = __hm.plugin("maker/katabgwindah", __meta)
