'use strict'
// Read the same lazy modules as the command router. Do not capture stale functions on reload.
const registry = require('./modreg')
const hooks = require('./packed-hooks.json')
const callbacks = new Map()
function packed(rel) {
  if (!Object.hasOwn(hooks, rel)) throw new Error('Unknown packed hook ' + rel)
  if (!callbacks.has(rel)) {
    const entries = hooks[rel].map((name) => [
      name,
      async (...args) => {
        const mod = await registry.get('engine3', rel)
        return mod[name](...args)
      },
    ])
    callbacks.set(rel, Object.freeze(Object.fromEntries(entries)))
  }
  return callbacks.get(rel)
}
module.exports = packed
