'use strict'

const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..')
const MANIFEST_PATH = path.join(__dirname, 'data', 'merged-families.json')

let _manifestCache = null
const _handlerCache = new Map()

function loadManifest() {
  if (_manifestCache) return _manifestCache
  try {
    _manifestCache = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
  } catch {
    _manifestCache = {}
  }
  return _manifestCache
}

function getFamily(familyKey) {
  const m = loadManifest()
  return m[familyKey] || { primary: familyKey, entries: {} }
}

function getAliases(familyKey, keepHidden = true) {
  const fam = getFamily(familyKey)
  const out = [fam.primary || familyKey]
  if (!keepHidden) return out
  const seen = new Set(out)
  for (const entry of Object.values(fam.entries || {})) {
    for (const trig of entry.triggers || []) {
      const t = String(trig).toLowerCase().trim()
      if (t && !seen.has(t)) {
        seen.add(t)
        out.push(t)
      }
    }
  }
  return out
}

function loadDelegate(relPath) {
  if (_handlerCache.has(relPath)) return _handlerCache.get(relPath)
  const full = path.join(ROOT, relPath)
  if (!fs.existsSync(full)) return null
  const mod = require(full)
  _handlerCache.set(relPath, mod)
  return mod
}

function createFamilyRunner(familyKey, opts = {}) {
  const usageTemplate = opts.usage || `.${familyKey} <option>`
  const label = opts.label || familyKey.toUpperCase()

  return async function mergedFamilyRun(ctx) {
    const fam = getFamily(familyKey)
    const prefix = ctx.prefix ?? '.'
    const usage = usageTemplate.replace(/(^|\s)\./g, (_, before) => before + prefix)
    const entries = fam.entries || {}
    const keys = Object.keys(entries).sort()
    const usedCommand = String((ctx && ctx.command) || '')
      .toLowerCase()
      .trim()
    const rawText = String((ctx && ctx.text) || '').trim()
    const reply = (t) => (ctx && typeof ctx.reply === 'function' ? ctx.reply(t) : null)

    let chosenKey = null
    let remainingText = rawText

    if (usedCommand && usedCommand !== fam.primary) {
      for (const [k, entry] of Object.entries(entries)) {
        if (k === usedCommand || (entry.triggers || []).includes(usedCommand)) {
          chosenKey = k
          break
        }
      }
    }

    if (!chosenKey) {
      const tokens = rawText.split(/\s+/).filter(Boolean)
      const first = (tokens[0] || '').toLowerCase()

      if (!first || first === 'list' || first === 'help') {
        if (keys.length === 0) return reply(`No options registered under ${prefix}${fam.primary} yet.`)
        const { hexList } = require('./fonts')
        return reply(`📁 *${label}* (${keys.length})\nUsage: \`${usage}\`\n\n${hexList(keys)}`)
      }

      if (Object.hasOwn(entries, first)) {
        chosenKey = first
        remainingText = rawText.slice(tokens[0].length).trim()
      } else {
        const matchKey = keys.find(
          (k) => (entries[k].triggers || []).includes(first) || k === first.replace(/^to/, ''),
        )
        if (matchKey) {
          chosenKey = matchKey
          remainingText = rawText.slice(tokens[0].length).trim()
        }
      }
    }

    if (!chosenKey || !entries[chosenKey]) {
      return reply(
        `Unknown option. Use \`${usage}\` or \`${prefix}${fam.primary} list\` (${keys.length} available).`,
      )
    }

    const entry = entries[chosenKey]
    const delegate = loadDelegate(entry.delegatePath)
    if (!delegate) return reply(`Handler for "${chosenKey}" could not be loaded.`)

    const command = entry.originalPrimary
    const nextCtx = {
      ...ctx,
      command,
      text: remainingText,
      args: remainingText ? remainingText.split(/\s+/) : [],
      body: prefix + command + (remainingText ? ' ' + remainingText : ''),
    }
    const deny = (key) => reply(require('./v8/words').t(ctx, key))
    if (delegate.owner && !ctx.isOwner) return deny('owner')
    if (delegate.premium && !ctx.isPremium && !ctx.isOwner) return deny('premium')
    if ((delegate.group || delegate.admin || delegate.botAdmin) && !ctx.isGroup) return deny('group')
    if (delegate.admin && !ctx.isAdmin && !ctx.isOwner) return deny('admin')
    if (delegate.botAdmin && !ctx.isBotAdmin) return deny('botAdmin')

    const fn = typeof delegate === 'function' ? delegate : delegate.run || delegate.exec || delegate.handler
    if (typeof fn !== 'function') return reply(`Handler for "${chosenKey}" has no runnable export.`)
    return fn.call(delegate, nextCtx)
  }
}

module.exports = {
  MANIFEST_PATH,
  loadManifest,
  getFamily,
  getAliases,
  createFamilyRunner,
}
