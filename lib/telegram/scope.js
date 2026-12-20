'use strict'

// GramJS uses signed, marked chat IDs. Keep them as strings throughout.
function selectedChat(self) {
  const value = (process.env.TELEGRAM_CHAT_ID || '').trim()
  if (value === 'me') return String(self)
  return /^-?[1-9]\d{0,15}$/.test(value) ? value : null
}

module.exports = { selectedChat }
