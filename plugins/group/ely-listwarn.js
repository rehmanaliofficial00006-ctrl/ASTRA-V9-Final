// cr: Abdul MD — ported from Elysia Assistant V5 (group/listwarn.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "listwarn",
  "command": ["warnings","warnlist","listwarn2"],
  "category": "group",
  "desc": "Melihat daftar warning member",
  "usage": ".listwarn atau .listwarn @user",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("group/listwarn", __meta)
