// cr: Abdul MD — ported from Elysia Assistant V5 (canvas/auralys.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "auralys",
  "command": [
    "auralys",
    "posterlagu",
    "auralysposter",
    "musicposter"
  ],
  "category": "maker",
  "desc": "Membuat poster lagu 3D gaya Auralys (4 kartu pemutar musik 3D mengelilingi foto, cover otomatis Deezer/iTunes)",
  "usage": ".auralys <lagu1> | <lagu2> | <lagu3> | <lagu4> [--nocut]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("canvas/auralys", __meta)
