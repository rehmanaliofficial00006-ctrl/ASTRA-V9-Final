'use strict'

const { redactSecrets } = require('../security')
const { fetchBuffer } = require('../safefetch')
const { sniff } = require('../docutil')
const maxBytes = Math.min(60, Math.max(1, Number(process.env.MD_MEDIA_MB) || 60)) * 1048576

// Resolve just the attachment or explicit reply. Do not fetch chat history.
async function sourceFor(m) {
  const source = m.replyTo?.replyToMsgId ? await m.getReplyMessage() : m.file && !m.webPreview ? m : null
  if (!source || source.noforwards || source.media?.ttlSeconds || source.ttlPeriod ||
      (source.chatId != null && String(source.chatId) !== String(m.chatId))) return null
  return source
}

function mediaReader(source) {
  let pending
  return async types => {
    if (!source?.file || source.webPreview) return null
    const f = source.file
    const mime = f.mimeType || 'application/octet-stream'
    const kind = mime === 'image/webp' && types.includes('stickerMessage') ? 'sticker' : mime.split('/')[0]
    const type = types.includes(kind + 'Message') ? kind + 'Message' : 'documentMessage'
    if (!types.includes(type)) return null
    const limit = kind === 'image' || kind === 'sticker' ? Math.min(maxBytes,15*1048576) : maxBytes
    function check(size) {
      if (Number(size) > limit) throw Error('Media too large • max ' + limit/1048576 + ' MB')
    }
    check(f.size)
    pending ||= source.downloadMedia({ progressCallback: check })
    const buffer = await pending
    if (!Buffer.isBuffer(buffer) || !buffer.length) return null
    check(buffer.length)
    return { type, buffer, info:{ mimetype:mime, fileLength:buffer.length, fileName:f.name, seconds:f.duration } }
  }
}

async function sendAttachment(item, upload) {
  const type = ['audio','video','image','sticker','document'].find(k => item[k])
  if (!type) throw Error('Unsupported payload')
  let buffer = item[type]
  if (!Buffer.isBuffer(buffer)) {
    const url = typeof buffer === 'string' ? buffer : buffer?.url
    if (!/^https?:\/\//i.test(url || '')) throw Error('Unsupported file')
    buffer = (await fetchBuffer(url, {maxBytes, timeout:30000, retries:0})).buffer
  }
  const detected = sniff(buffer)
  if (type !== 'document' && !['audio','image','video'].includes(detected.kind)) throw Error('Invalid media')
  const name = type === 'document' && item.fileName ? item.fileName : 'ASTRA.' + detected.ext
  const options = { voiceNote:!!item.ptt, forceDocument:type === 'document' }
  if (type === 'sticker' && detected.ext === 'webp') {
    const { Api } = require('telegram')
    options.attributes = [new Api.DocumentAttributeSticker({alt:'✨',stickerset:new Api.InputStickerSetEmpty()})]
  }
  return upload(buffer, name, redactSecrets(item.caption || ''), options)
}

// Plugins see a chat-scoped transport only. No real WhatsApp socket, session or Telegram client.
async function dispatch(route, env) {
  const { plugin,trigger:command } = route
  const { me,chat,m,source,readMedia,upload,text,reply } = env
  const from = 'tgchat' + chat + '@telegram'
  const sender = 'tguser' + me.id + '@telegram'
  const body = '.' + command + (text ? ' ' + text : '')
  const key = { remoteJid:from, id:String(m.id), fromMe:false }
  const quote = source && source !== m && source.message
  const message = quote ? {extendedTextMessage:{text:body,contextInfo:{
    stanzaId:String(source.id),quotedMessage:{conversation:quote}
  }}} : {conversation:body}
  const msg = { key, message, pushName:me.firstName || 'Telegram', messageTimestamp:Math.floor(Date.now()/1000) }
  let sent = 0
  const respond = async value => {
    if (typeof value !== 'string' || !value.trim()) return
    sent++
    return reply(redactSecrets(value.replaceAll('@' + sender.split('@')[0], msg.pushName)))
  }
  const sock = {
    ev:new (require('node:events').EventEmitter)(),
    user:{ id:'astra@telegram', name:'ASTRA' },
    readTelegramMedia:readMedia,
    async sendMessage(to, item) {
      // Older reply(text, options) helpers pass the options object in place of the chat.
      if (to && typeof to === 'object' && Array.isArray(to.mentions)) to = from
      if (to !== from) throw Error('Different chat')
      if (item.react) return
      if (item.text) return respond(item.text)
      await sendAttachment(item,upload)
      sent++
    },
    async sendTelegramHtml(html, label) {
      if (route.category !== 'Apps') throw Error('Not an app')
      await upload(Buffer.from(html), command + '.html', label, {forceDocument:true})
      sent++
    }
  }
  const params = {
    sock, from, sender, msg, body, command, text, args:text ? text.split(/\s+/) : [],
    pushName:msg.pushName, prefix:'.', config:require('../../config'), reply:respond, react:async () => {},
    isOwner:false, isAdmin:false, isBotAdmin:false, isGroup:false, isPremium:false
  }
  if (['isprime','primecheck'].includes(command) && Number.parseInt(text,10) > 1e12)
    return reply('Max 1,000,000,000,000')
  if (route.direct && !text && plugin.usage) return reply(require('./catalog').describe(command))
  await plugin.run(params)
  if (!sent) await reply(require('./catalog').describe(command))
}

module.exports = { dispatch, mediaReader, sourceFor }
