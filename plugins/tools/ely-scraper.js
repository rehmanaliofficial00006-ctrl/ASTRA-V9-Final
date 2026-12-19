// cr: Abdul MD — ported from Elysia Assistant V5 (tools/scraper.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "scraper",
  "command": [
    "scraper",
    "autoscrape",
    "buatscraper"
  ],
  "category": "tools",
  "desc": "Inspeksi website + AI bikin scraper Node.js CJS yang siap dipakai (diuji otomatis)",
  "usage": ".scraper <url> [| instruksi] [| contoh url]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 120,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/scraper", __meta)
