'use strict'
module.exports = require('../../lib/astra-ai-command')({name: "astracode", desc: "Generate and explain code with AI", usage: ".astracode <language or task>", example: ".astracode JavaScript todo list", format: x => "Generate correct, readable code for this task. Include a short explanation and assumptions. Task: " + x})
