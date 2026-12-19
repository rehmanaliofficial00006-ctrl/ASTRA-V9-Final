'use strict'
const { displayIndex } = require('../menu-actions')
const definitions = require('./commands.json')
const reserved = new Set(definitions.flatMap((d) => d.names))
if (reserved.size !== definitions.flatMap((d) => d.names).length) throw Error('Duplicate v8 command')
function install(map) {
  const legacy = new Map()
  const moved = new Set()
  for (const name of reserved) {
    const old = map.get(name)
    if (!old) continue
    if (map.has('v7' + name)) throw Error('Compatibility alias already assigned')
    legacy.set(name, old)
    moved.add(old)
    map.set('v7' + name, old)
  }
  for (const old of moved) {
    const original = [].concat(old.command)[0]
    if (reserved.has(original)) old.compatPrimary = original
    const renamed = (c) => (reserved.has(c) ? 'v7' + c : c)
    for (const field of ['hints', 'routes', 'descs', 'usages']) {
      if (old[field])
        old[field] = Object.fromEntries(Object.entries(old[field]).map(([k, v]) => [renamed(k), v]))
    }
    old.command = [].concat(old.command).map((c) => (reserved.has(c) ? 'v7' + c : c))
    const run = old.run
    old.run = function (ctx) {
      const name = ctx.command.slice(2)
      if (!ctx.command.startsWith('v7') || legacy.get(name) !== old) return run.call(this, ctx)
      if (ctx.isGroup && ['favorite', 'fav', 'favorites'].includes(name))
        return ctx.reply('Apni fehrist private chat mein dekhein.')
      return run.call(this, {
        ...ctx,
        command: name,
        body: ctx.prefix + name + (ctx.text ? ' ' + ctx.text : ''),
      })
    }
  }
  for (const d of definitions) {
    const owner = d.role.startsWith('owner'),
      admin = d.role === 'admin',
      group = admin || d.role === 'ownerGroup'
    const plug = {
      name: d.names[0],
      command: d.names,
      category: d.category,
      desc: d.desc,
      usage: d.usage,
      example: d.example,
      owner,
      admin,
      group,
      plain: true,
      v8: true,
      needsInfo: true,
      async run(ctx) {
        if (owner && !ctx.isOwner) return ctx.reply(require('./words').t(ctx, 'owner'))
        if (group && !ctx.isGroup) return ctx.reply(require('./words').t(ctx, 'group'))
        if (admin && !ctx.isAdmin && !ctx.isOwner) return ctx.reply(require('./words').t(ctx, 'admin'))
        return require('./main').run(ctx, map, legacy)
      },
    }
    Object.defineProperty(plug, '__file', { value: __filename })
    for (const n of d.names) map.set(n, plug)
  }
  const providers = require('./providers.json')
  for (const p of new Set(map.values())) {
    const f = String(p.__file).replace(/\\/g, '/').split('/plugins/').pop()
    if (providers[f]) p.apiKeyName = providers[f]
  }
  for (const plugin of new Set(map.values())) groupAliases(plugin)
  map.catalog = Object.freeze([...new Set(map.values())])
  map.v8added = definitions
    .flatMap((d) => (d.previousAliases ? d.names.slice(0, 1) : d.names))
    .filter((n) => !legacy.has(n))
    .sort()
  delete map.menuIndex
}

// A plugin can expose independent actions. Only group names for the same action.
const actions = require('./actions.json')
function groupAliases(plugin) {
  const file = String(plugin.__file).replace(/\\/g, '/').split('/plugins/').pop()
  const routes = plugin.routes || actions[file]
  const buckets = new Map()
  const commands = [].concat(plugin.command)
  for (const name of commands) {
    const key = routes ? (Object.hasOwn(routes, name) ? routes[name] : name) : commands[0]
    if (!buckets.has(key)) buckets.set(key, [])
    buckets.get(key).push(name)
  }
  const aliases = new Map()
  for (const [key, names] of buckets) {
    const first = names.includes(key) ? key : names.find((n) => !n.startsWith('v7')) || names[0]
    const ordered = [first, ...names.filter((n) => n !== first)]
    for (const n of names) aliases.set(n, ordered)
  }
  Object.defineProperty(plugin, 'aliasGroups', { value: aliases, configurable: true })
}
function index(map) {
  if (map.menuIndex?.size === map.size) return map.menuIndex
  const groups = require('../menugroups')
  const allNames = [...map.keys()].sort(),
    names = [],
    byGroup = new Map(),
    allByGroup = new Map(groups.groupOrder.map(id => [id, []])),
    byCategory = new Map(),
    tags = new Map(),
    canonical = new Map()
  for (const n of allNames) {
    const p = map.get(n)
    if (!p || typeof n !== 'string' || !n.trim()) continue
    const aliases = p.aliasGroups?.get?.(n)
    let candidate = aliases?.find?.(a => map.get(a) === p) || p.routes?.[n]
    // Older catalog callers may supply plain plugins before install() has built aliasGroups.
    if (!p.aliasGroups && !p.routes && !p.multi && !p.descs && !p.usages && Array.isArray(p.command)) {
      candidate = p.command.map(a => String(a).trim().toLowerCase()).find(a => map.get(a) === p)
    }
    const primary = candidate && map.get(candidate) === p ? candidate : n
    canonical.set(n, primary)
    const g = groups.groupForRoute(primary, p, n)
    allByGroup.get(g).push(n)
    tags.set(n, g)
    if (n !== primary || /^v7/.test(n)) continue
    names.push(n)
    const cat = String(p.category || 'other').toLowerCase()
    for (const [m, k] of [
      [byGroup, g],
      [byCategory, cat],
    ]) {
      if (!m.has(k)) m.set(k, [])
      m.get(k).push(n)
    }
  }
  return (map.menuIndex = { size: map.size, names, allNames, canonical, byGroup, allByGroup, byCategory, tags, ...displayIndex(map, canonical, tags) })
}
module.exports = { install, index, definitions }
