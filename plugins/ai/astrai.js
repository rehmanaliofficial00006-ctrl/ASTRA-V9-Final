'use strict'
module.exports = require('../../lib/astra-ai-command')({name: "astrai", desc: "AI assistant with Kyzz to Aqua fallback", usage: ".astrai <question>", example: ".astrai What is Python?", format: x => x})
