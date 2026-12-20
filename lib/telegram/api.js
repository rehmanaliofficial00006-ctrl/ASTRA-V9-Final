'use strict'

const MB = 1024 * 1024
const replyTo = id => id ? { reply_parameters: { message_id:id, allow_sending_without_reply:true } } : {}

function createApi(token, signal, request = fetch) {
  const base = 'https://api.telegram.org/'
  const timeout = ms => AbortSignal.any([signal, AbortSignal.timeout(ms)])
  async function call(method, params = {}) {
    const multipart = params instanceof FormData
    const response = await request(base + 'bot' + token + '/' + method, {
      method:'POST', redirect:'error', signal:timeout(multipart ? 120000 : 45000),
      headers:multipart ? {} : { 'content-type':'application/json' },
      body:multipart ? params : JSON.stringify(params)
    })
    const data = await response.json()
    if (!data.ok) throw Object.assign(Error('Bot API request failed'), {
      code:data.error_code, retryAfter:Number(data.parameters?.retry_after) || 0
    })
    return data.result
  }

  async function download(fileId, progressCallback) {
    const file = await call('getFile', {file_id:fileId})
    if (!/^[\w-]+\/[\w.-]+$/.test(file.file_path || '') || file.file_size > 20*MB) throw Error('Invalid attachment')
    const result = await request(base + 'file/bot' + token + '/' + file.file_path, {
      redirect:'error', signal:timeout(60000)
    })
    if (!result.ok) throw Error('Download failed')
    const chunks = []
    let size = 0
    for await (const chunk of result.body) {
      size += chunk.length
      if (size > 20*MB) throw Error('File too large')
      progressCallback(size)
      chunks.push(chunk)
    }
    return Buffer.concat(chunks)
  }

  function message(raw, includeReply = true) {
    const m = {
      chatId:raw.chat.id, id:raw.message_id, senderId:raw.from?.id,
      message:raw.text || raw.caption || '', noforwards:!!raw.has_protected_content
    }
    const attachment = raw.photo?.at(-1) || raw.document || raw.video || raw.audio || raw.voice || raw.sticker || raw.animation
    if (attachment?.file_id) {
      const mimeType = attachment.mime_type || (raw.photo ? 'image/jpeg' : raw.sticker && !attachment.is_animated && !attachment.is_video ? 'image/webp' : 'application/octet-stream')
      m.file = { name:attachment.file_name, mimeType, size:attachment.file_size,
        width:attachment.width, height:attachment.height, duration:attachment.duration }
      m.downloadMedia = ({progressCallback}) => download(attachment.file_id,progressCallback)
    }
    if (includeReply && raw.reply_to_message?.chat &&
        (!raw.reply_to_message.business_connection_id || raw.reply_to_message.business_connection_id === raw.business_connection_id)) {
      m.replyTo = { replyToMsgId:raw.reply_to_message.message_id }
      m.getReplyMessage = async () => message(raw.reply_to_message, false)
    }
    return m
  }

  // Every send, including media retries, stays on the same connection and in the same chat.
  function transport(connection, peer, active) {
    function sendRequest(method, params) {
      if (connection) {
        const multipart = params instanceof FormData
        const destination = multipart ? params.get('chat_id') : params.chat_id
        if (!active() || String(destination) !== peer) throw Error('Secretary scope changed')
        if (multipart) params.set('business_connection_id',connection)
        else params.business_connection_id=connection
      }
      return call(method, params)
    }
    async function sendMessage(chat, data) {
      return sendRequest('sendMessage', {chat_id:chat, text:data.message, link_preview_options:{is_disabled:true}, ...replyTo(data.replyTo)})
    }
    async function sendFile(chat, {file, caption, replyTo:id, forceDocument, sticker, voiceNote}) {
      let kind = 'document'
      if (!forceDocument) {
        if (sticker && !caption && file.buffer.length <= 512*1024) kind = 'sticker'
        else if (/\.(png|jpe?g)$/i.test(file.name) && file.buffer.length <= 10*MB) kind = 'photo'
        else if (voiceNote && /\.(ogg|opus|mp3|m4a)$/i.test(file.name)) kind = 'voice'
        else if (/\.(mp3|m4a)$/i.test(file.name)) kind = 'audio'
        else if (/\.mp4$/i.test(file.name)) kind = 'video'
      }
      const send = type => {
        const form = new FormData()
        form.set('chat_id',String(chat))
        if (id) form.set('reply_parameters',JSON.stringify(replyTo(id).reply_parameters))
        if (caption) form.set('caption',caption)
        form.set(type,new Blob([file.buffer]),file.name)
        return sendRequest('send' + type[0].toUpperCase() + type.slice(1),form)
      }
      try { return await send(kind) } catch (e) {
        if (kind !== 'document' && e.code === 400) return send('document')
        throw e
      }
    }
    const sendPoll = (chat,question,options) => sendRequest('sendPoll',{
      chat_id:chat,question,options:options.map(text=>({text})),is_anonymous:true
    })
    return {sendMessage, sendFile, sendPoll}
  }
  return {call, message, ...transport(), forBusiness:transport}
}

module.exports = { createApi }
