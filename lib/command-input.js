'use strict'

function parseCommand(body, prefixLength) {
  if (prefixLength < 0) return null
  const args = body.slice(prefixLength).trim().split(/\s+/)
  const command = (args.shift() || '').toLowerCase()
  if (!command || command.length > 96) return null
  return { command, args }
}
module.exports = { parseCommand }
