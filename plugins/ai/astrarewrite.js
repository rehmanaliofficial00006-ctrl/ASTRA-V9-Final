'use strict'
module.exports = require('../../lib/astra-ai-command')({name: "astrarewrite", desc: "Rewrite a message professionally", usage: ".astrarewrite <text>", example: ".astrarewrite send me work today", format: x => "Rewrite this message professionally and politely, keeping the meaning and language. Text: "+x})
