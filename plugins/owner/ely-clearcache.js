// cr: Abdul MD — ported from Elysia Assistant V5 (owner/clearcache.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "clearcache",
  "command": [
    "clearcache",
    "autoclearcache",
    "delcache",
    "cleandbcache"
  ],
  "category": "owner",
  "desc": "Bersihkan atau atur auto-clear folder database/cache",
  "usage": ".clearcache [status|on|off]",
  "owner": true,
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
module.exports = __hm.plugin("owner/clearcache", __meta)
