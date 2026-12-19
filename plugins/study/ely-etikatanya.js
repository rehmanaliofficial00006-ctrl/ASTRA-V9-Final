// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/etikatanya.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "etikatanya",
  "command": [
    "etikatanya"
  ],
  "category": "study",
  "desc": "Panduan etika bertanya yang baik di grup/forum",
  "usage": ".etikatanya",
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
module.exports = __hm.plugin("edukasi/etikatanya", __meta)
