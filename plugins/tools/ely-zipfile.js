// cr: Abdul MD — ported from Elysia Assistant V5 (tools/zipfile.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "zipfile",
  "command": [
    "zipfile",
    "zip",
    "cekzip"
  ],
  "category": "tools",
  "desc": "Bungkus file jadi arsip ZIP atau cek & ekstrak isi file ZIP langsung di chat",
  "usage": ".zip [nama] atau .cekzip [nomor_file] (reply file)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 4,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/zipfile", __meta)
