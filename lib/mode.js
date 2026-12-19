// cr: Abdul MD
// lib/mode.js — Authoritative Unified Mode System (PUBLIC, PRIVATE, GROUP)
'use strict'

const fs = require('fs')
const { resolveDataPath, writeJsonSync } = require('./atomic')

const MODES = Object.freeze({
  PUBLIC: 'public',
  PRIVATE: 'private',
  GROUP: 'group'
})

const VALID_MODES = Object.freeze([MODES.PUBLIC, MODES.PRIVATE, MODES.GROUP])

const MODE_DESCRIPTIONS = Object.freeze({
  [MODES.PUBLIC]: 'Bot works for everyone in both private chats and groups.',
  [MODES.PRIVATE]: 'Only the bot owner can use commands (all other users ignored).',
  [MODES.GROUP]: 'Bot works in private chats and completely ignores all group messages & commands.'
})

let cachedMode = null
let cachedSettingsPath = null

function getSettingsPath() {
  return resolveDataPath('settings.json')
}

function normalizeMode(raw) {
  const m = String(raw || '').trim().toLowerCase()
  if (m === MODES.PUBLIC || m === MODES.PRIVATE || m === MODES.GROUP) return m
  // Migrate legacy 'self' persisted value to 'private'
  if (m === 'self') return MODES.PRIVATE
  return null
}

function readSettingsFile() {
  const file = getSettingsPath()
  try {
    const raw = fs.readFileSync(file, 'utf8')
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

function loadMode() {
  const file = getSettingsPath()
  const data = readSettingsFile()
  const normalized = normalizeMode(data.mode) || MODES.PUBLIC
  cachedMode = normalized
  cachedSettingsPath = file
  return cachedMode
}

function getMode() {
  const file = getSettingsPath()
  if (cachedMode && cachedSettingsPath === file) return cachedMode
  return loadMode()
}

function setMode(rawMode) {
  const next = normalizeMode(rawMode)
  if (!next || !VALID_MODES.includes(next) || String(rawMode || '').trim().toLowerCase() === 'self') {
    return {
      ok: false,
      error: `Invalid mode "${String(rawMode || '')}". Valid modes: ${VALID_MODES.map((m) => m.toUpperCase()).join(', ')}.`
    }
  }
  const previous = getMode()
  const file = getSettingsPath()
  const data = readSettingsFile()
  data.mode = next
  writeJsonSync(file, data, 2)
  cachedMode = next
  cachedSettingsPath = file
  return { ok: true, mode: next, previous }
}

function shouldProcess({ isGroup = false, isOwner = false } = {}) {
  const mode = getMode()
  if (mode === MODES.GROUP && isGroup) {
    return { allowed: false, reason: 'GROUP_MODE_BLOCKED_IN_GROUP', mode }
  }
  if (mode === MODES.PRIVATE && !isOwner) {
    return { allowed: false, reason: 'PRIVATE_MODE_OWNER_ONLY', mode }
  }
  return { allowed: true, reason: 'ALLOWED', mode }
}

function getModeLabel(mode = getMode()) {
  return String(mode || MODES.PUBLIC).toUpperCase()
}

function getModeDescription(mode = getMode()) {
  return MODE_DESCRIPTIONS[mode] || MODE_DESCRIPTIONS[MODES.PUBLIC]
}

function resetCacheForTests() {
  cachedMode = null
  cachedSettingsPath = null
}

module.exports = {
  MODES,
  VALID_MODES,
  MODE_DESCRIPTIONS,
  normalizeMode,
  loadMode,
  getMode,
  setMode,
  shouldProcess,
  getModeLabel,
  getModeDescription,
  resetCacheForTests
}
