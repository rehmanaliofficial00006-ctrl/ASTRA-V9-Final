// cr: Abdul MD — ported from Elysia Assistant V5 (rich/gamerich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "gamerich",
  "command": [
    "gamerich",
    "gamepad",
    "mariorich",
    "gameboy",
    "gbrich"
  ],
  "category": "rich",
  "desc": "Konsol Handheld GameBoy Retro Berwarna (Super Mario World 1-1 + Multi-Stage & Color Palette)",
  "usage": ".mariorich",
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
module.exports = __hm.plugin("rich/gamerich", __meta)
