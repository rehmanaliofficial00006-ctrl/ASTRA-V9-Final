// cr: Abdul MD — ported from Elysia Assistant V5 (fun/pilihacak.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pilihacak",
  "command": [
    "pilihacak"
  ],
  "category": "fun",
  "desc": "Pilih 1 opsi secara acak (.pilihacak kopi|teh|susu)",
  "usage": ".pilihacak opsi1|opsi2|opsi3",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("fun/pilihacak", __meta)
