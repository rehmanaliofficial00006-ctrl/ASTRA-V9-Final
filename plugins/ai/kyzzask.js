'use strict'
module.exports = require('../../lib/astra-ai-command')({name: "kyzzask", desc: "Ask Kyzz directly, no fallback", usage: ".kyzzask <question>", example: ".kyzzask Explain REST APIs", format: x => x, order: ["kyzz"]})
