'use strict'

// Adapter compatibility. Never truncate the registry to fit an interactive card.
module.exports.send = (ctx, sub) => require('./modernmenu').send({ ...ctx, textOnly: sub === 'text' })
