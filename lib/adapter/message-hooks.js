'use strict'
// Translate serialized messages for the same stores used by the main commands.
const activity = require('../activity')
const guard = require('../guard')
const spam = require('../antispam')
const quiz = require('./quiz')
const { getGroup } = require('../groups')
const { userOf } = require('../utils')
const pendingSpam = new WeakMap()

function incrementChatCount(chat, sender) {
  if (chat && sender) activity.count(chat, sender)
}
async function checkAfk(m, sock) {
  if (m.fromMe || m.key?.fromMe || !m.sender) return
  await guard.handleAfk(sock, m, {
    from: m.chat, sender: m.sender, senderCandidates: [m.sender, m.key?.participantAlt].filter(Boolean),
    body: m.body || m.text, prefix: m.prefix || require('../../config').prefix,
  })
}
function checkSpam(m) {
  if (!m.isGroup || m.isAdmin || m.isOwner || m.fromMe || m.key?.fromMe || !m.key || !m.sender || !spam.enabled(m.chat)) return false
  const hit = spam.check(m.chat, m.sender, m.key)
  if (hit) pendingSpam.set(m, hit)
  return Boolean(hit)
}
async function handleSpamAction(m, sock) {
  const hit = pendingSpam.get(m)
  if (!hit) return
  pendingSpam.delete(m)
  if (m.isBotAdmin) await Promise.allSettled(hit.keys.map(key => sock.sendMessage(m.chat, { delete: key })))
  if (hit.warn) await sock.sendMessage(m.chat, { text: '🚫 @' + userOf(m.sender) + ' Please slow down.', mentions: [m.sender] })
}
function detectBot(m) {
  return Boolean(m.isGroup && m.isBotAdmin === false && getGroup(m.chat).antibotAdmin)
}
function family100AnswerHandler(m, sock) {
  if (!quiz.games.get(m.chat)?.family || m.isCommand || m.fromMe) return false
  return quiz.answer(sock, m.chat, m.sender, m, m.body || m.text || '')
}
module.exports = { incrementChatCount, checkAfk, checkSpam, handleSpamAction, detectBot, family100AnswerHandler }
