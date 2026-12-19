// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_demon.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_demon",
  "command": [
    "fx_demon"
  ],
  "category": "audio",
  "desc": "Efek suara Demon gelap",
  "usage": ".fx_demon (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_demon", __meta)
