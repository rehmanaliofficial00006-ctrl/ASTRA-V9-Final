// cr: Abdul MD — ported from Elysia Assistant V5 (rich/destroyrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "destroyrich",
  "command": [
    "destroyrich"
  ],
  "category": "rich",
  "desc": "Destroy Any Website: demo hancurkan situs pixel di chat (pistol, shotgun, granat) + tombol buka game aslinya",
  "usage": ".destroyrich",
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
module.exports = __hm.plugin("rich/destroyrich", __meta)
