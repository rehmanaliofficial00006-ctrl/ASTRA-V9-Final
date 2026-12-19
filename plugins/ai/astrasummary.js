'use strict'
module.exports = require('../../lib/astra-ai-command')({name: "astrasummary", desc: "Summarize text into key points", usage: ".astrasummary <text>", example: ".astrasummary Paste your article here", format: x => "Summarize only the supplied text in concise bullet points. Preserve facts and qualifications. Text: " + x})
