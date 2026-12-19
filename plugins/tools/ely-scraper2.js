// cr: Abdul MD — ported from Elysia Assistant V5 (tools/scraper2.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "scraper2",
  "command": [
    "scraper2",
    "autoscraper2"
  ],
  "category": "tools",
  "desc": "Buat scraper otomatis dari URL website via AI",
  "usage": ".scraper2 <url> | <instruksi> | <contoh input>",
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
module.exports = __hm.plugin("tools/scraper2", __meta)
