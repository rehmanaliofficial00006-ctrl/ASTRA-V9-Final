// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/istilahekonomi.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "istilahekonomi",
  "command": [
    "istilahekonomi"
  ],
  "category": "study",
  "desc": "Istilah dasar Ekonomi & Bisnis",
  "usage": ".istilahekonomi",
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
module.exports = __hm.plugin("edukasi/istilahekonomi", __meta)
