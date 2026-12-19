'use strict'
module.exports = require('../../lib/astra-ai-command')({name: "astraquiz", desc: "Make five practice questions with answer key", usage: ".astraquiz <topic>", example: ".astraquiz computer networks", format: x => "Create five multiple-choice practice questions on this topic, four options each, followed by an answer key with explanations. Topic: "+x})
