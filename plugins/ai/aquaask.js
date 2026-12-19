'use strict'
module.exports = require('../../lib/astra-ai-command')({name: "aquaask", desc: "Ask Aqua GLM 4.7 directly, no fallback", usage: ".aquaask <question>", example: ".aquaask Explain JavaScript", format: x => x, order: ["aqua"]})
