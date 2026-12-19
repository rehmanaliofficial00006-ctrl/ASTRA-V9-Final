// cr: Abdul MD — ported from Elysia Assistant V5 (tools/koversi-celcius.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "koversi-celcius",
  "command": [
    "koversi-celcius",
    "celfar",
    "tofahrenheit"
  ],
  "category": "tools",
  "desc": "Konversi Celcius ke Fahrenheit",
  "usage": ".koversi-celcius 30",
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
module.exports = __hm.plugin("tools/koversi-celcius", __meta)
