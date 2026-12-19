// cr: Abdul MD — ported from Elysia Assistant V5 (download/autodl-run.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "autodl-run",
  "command": [
    "autodl-run",
    "autodlrun"
  ],
  "category": "downloader",
  "desc": "Fitur download autodl-run",
  "usage": ".autodl-run",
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
module.exports = __hm.plugin("download/autodl-run", __meta)
