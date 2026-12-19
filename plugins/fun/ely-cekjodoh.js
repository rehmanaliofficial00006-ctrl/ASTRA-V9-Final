// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekjodoh.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekjodoh",
  "command": ["cekjodoh","match"],
  "category": "fun",
  "desc": "Cek kecocokan jodoh & ramalan rumah tangga kocak",
  "usage": ".cekjodoh <nama1> & <nama2> / @tag1 @tag2",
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
module.exports = __hm.plugin("cek/cekjodoh", __meta)
