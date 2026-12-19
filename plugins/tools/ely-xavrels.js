// cr: Abdul MD — ported from Elysia Assistant V5 (tools/xavrels.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "xavrels",
  "command": ["xavrels","xav"],
  "category": "tools",
  "desc": "Scrape semua tool dari XAVRELS MULTITOOLS",
  "usage": ".xavrels",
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
module.exports = __hm.plugin("tools/xavrels", __meta)
