// cr: Abdul MD — ported from Elysia Assistant V5 (tools/stripmeta.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stripmeta",
  "command": [
    "stripmeta",
    "hapusmeta",
    "cleanexif"
  ],
  "category": "tools",
  "desc": "Hapus seluruh metadata EXIF/GPS/kamera dari foto demi privasi (100% lokal)",
  "usage": ".stripmeta (reply/kirim foto atau dokumen gambar)",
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
module.exports = __hm.plugin("tools/stripmeta", __meta)
