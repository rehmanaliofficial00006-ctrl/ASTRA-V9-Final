'use strict'

// These ordered groups describe equivalent user tasks across independent plugins.
// Only registered names are eligible. No fuzzy matching or numeric suffix stripping.
const families = require('./menu-equivalents.json')
const { groupOrder } = require('./menugroups')

function accessKey(plugin, name, group) {
  const hint = plugin.hints?.[name] || {}
  const has = key => !!(plugin[key] || hint[key])
  // bot.js also requires a group chat for either admin check.
  return [group, has('owner'), has('premium'), has('private'),
    has('group') || has('admin') || has('botAdmin'), has('admin'), has('botAdmin')].join('/')
}

function displayIndex(map, canonical, tags) {
  const selected = new Map()
  const buckets = new Map()
  const display = new Map()
  const displayGroups = new Map(groupOrder.map(id => [id, []]))
  const displayCategories = new Map()
  for (const family of families) {
    for (const name of family) {
      const primary = canonical.get(name)
      if (primary && !selected.has(primary)) selected.set(primary, family)
    }
  }
  for (const [name, primary] of canonical) {
    const family = selected.get(primary)
    const action = family ? family[0] : primary
    const key = action + '\0' + accessKey(map.get(name), name, tags.get(name))
    let bucket = buckets.get(key)
    if (!bucket) {
      bucket = { names: [], preferred: family || [primary] }
      buckets.set(key, bucket)
    }
    bucket.names.push(name)
  }
  for (const { names, preferred } of buckets.values()) {
    // Fall back to a working alias if the preferred plugin is unavailable.
    const choice = preferred.find(n => names.includes(n)) ||
      names.find(n => canonical.get(n) === n) || names[0]
    for (const n of names) display.set(n, choice)
  }
  const displayNames = [...canonical.keys()].filter(n => display.get(n) === n)
  for (const name of displayNames) {
    displayGroups.get(tags.get(name)).push(name)
    const category = String(map.get(name).category || 'other').toLowerCase()
    if (!displayCategories.has(category)) displayCategories.set(category, [])
    displayCategories.get(category).push(name)
  }
  return { display, displayNames, displayGroups, displayCategories }
}

module.exports = { displayIndex, accessKey }
