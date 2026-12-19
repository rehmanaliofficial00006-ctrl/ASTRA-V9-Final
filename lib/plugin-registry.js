'use strict'
const path = require('path')

function triggers(plugin) {
  const commands = [].concat(plugin.command || [])
  if (!commands.length || commands.some(c => typeof c !== 'string' || !c || /\s/.test(c))) {
    throw new Error('Expected at least one nonempty, single-word command')
  }
  return [...new Set(commands.map(c => c.toLowerCase()))]
}

// Keep the existing pack precedence. Only advertise aliases that actually
// dispatch to this plugin, even when a later pack explicitly overrides one.
function registerPlugins(found, plugins, hooks, pluginDir) {
  const collisions = []
  found.sort((a, b) => (a.plugin.__ported || 0) - (b.plugin.__ported || 0) ||
    (a.file < b.file ? -1 : a.file > b.file ? 1 : 0))
  for (const { file, full, plugin, hook } of found) {
    if (hook) { hooks.push(plugin); continue }
    Object.defineProperty(plugin, '__file', { value: full, configurable: true, writable: true })
    for (const cmd of triggers(plugin)) {
      const prev = plugins.get(cmd)
      if (prev && plugin.__ported && !plugin.override) continue
      if (prev && prev !== plugin) {
        collisions.push(cmd + ' :: ' + path.relative(pluginDir, prev.__file) + ' -> ' + file)
      }
      plugins.set(cmd, plugin)
    }
  }
  for (const plugin of new Set(plugins.values())) {
    if (Array.isArray(plugin.command)) {
      plugin.command = triggers(plugin).filter(c => plugins.get(c) === plugin)
    }
  }
  require('./v8/registry').install(plugins)
  return collisions
}

module.exports = { triggers, registerPlugins }
