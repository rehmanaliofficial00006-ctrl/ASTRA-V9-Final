'use strict'

const fs = require('node:fs')
const { randomBytes } = require('node:crypto')
const { setTimeout:sleep } = require('node:timers/promises')
const { atomicWriteSync, resolveDataPath } = require('../atomic')
const secret = require('../secret')
const { createApi } = require('./api')
const { createSecretary } = require('./secretary')
const updatesWanted=['message','business_connection','business_message','edited_business_message','deleted_business_messages']

function createBot({env=process.env, file=resolveDataPath('.astra-private','telegram-bot.json'), apiFactory=createApi, now=Date.now}={}) {
  const token = (env.TELEGRAM_BOT_TOKEN || '').trim()
  const chat = (env.TELEGRAM_CHAT_ID || '').trim()
  const owner = (env.TELEGRAM_OWNER_ID || '').trim()
  const manual = !!(chat || owner)
  const controller = new AbortController()
  const { signal } = controller
  let bot, api, access, invitation, receive, clock, flushing=false, queue=[]
  let secretary, secretaryId
  let state='disabled', notice='Railway mein TELEGRAM_BOT_TOKEN set karein.'
  const status = () => ({ state, notice, name:bot?.username, chat:access?.chat, manual, secretary:secretary?.status() })
  function persist(next, reminders, connectionId=secretaryId) {
    const data = { bot:String(bot.id), paired:manual ? null : next, reminders,
      secretary:next && connectionId ? {owner:next.owner,id:connectionId} : undefined }
    atomicWriteSync(file,JSON.stringify(data),{mode:0o600})
    secretaryId=data.secretary?.id
    access=next
    queue=reminders
  }
  function load() {
    const data = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file,'utf8')) : {}
    const sameBot = data.bot === String(bot.id)
    if (manual) {
      if (!/^-?[1-9]\d{0,15}$/.test(chat) || (chat.startsWith('-') ? !/^[1-9]\d{0,15}$/.test(owner) : owner && chat!==owner)) {
        throw Error('Invalid chat configuration')
      }
      access={chat,owner:owner || chat}
    } else if (sameBot && data.paired?.owner===data.paired?.chat && /^[1-9]\d{0,15}$/.test(data.paired?.chat)) {
      access=data.paired
    }
    if (sameBot && access) queue=(data.reminders || []).filter(r=>r.chat===access.chat && r.owner===access.owner)
    if (sameBot && access && access.owner===access.chat && data.secretary?.owner===access.owner &&
        typeof data.secretary.id==='string') secretaryId=data.secretary.id
    if (manual && data.paired) persist(access,queue)
  }
  function cancel(sid) {
    if (invitation?.sid===sid) invitation=undefined
  }
  function action(sid, op) {
    if (!sid || manual || state!=='online') return false
    if (op==='unlink' && access) {
      persist(undefined,[])
      secretary.reset()
      invitation=receive=undefined
      return {ok:true}
    }
    if (op!=='link' || access) return false
    invitation={sid,key:randomBytes(24).toString('base64url'),until:now()+180000}
    return {ok:true, url:'https://t.me/'+bot.username+'?start='+invitation.key}
  }
  function schedule(peer, text, seconds) {
    if (!access || access.chat!==peer || queue.length>=100) throw Error('Reminder unavailable')
    persist(access,[...queue,{...access,at:now()+seconds*1000,text:secret.encrypt(text)}])
  }
  async function flush() {
    if (flushing || !access || signal.aborted) return
    const item=queue.find(r=>r.at<=now())
    if (!item) return
    flushing=true
    try {
      const text=secret.decrypt(item.text)
      if (text) await api.sendMessage(item.chat,{message:'⏰ '+text})
      if (queue.includes(item)) persist(access,queue.filter(r=>r!==item))
    } finally { flushing=false }
  }
  async function update(raw) {
    if (raw?.business_connection_id || raw?.sender_business_bot || !raw?.from || raw.from.is_bot || raw.sender_chat || raw.forward_origin || raw.via_bot ||
        !['private','group','supergroup'].includes(raw.chat?.type)) return
    const peer=String(raw.chat.id), sender=String(raw.from.id)
    if (!access) {
      if (!invitation || now()>=invitation.until || raw.chat.type!=='private' || peer!==sender ||
          raw.text!=='/start '+invitation.key) return
      invitation=undefined
      persist({chat:peer,owner:sender},[])
      await api.sendMessage(peer,{message:'ASTRA connected • Chat ID '+peer+'\n/menu ya /ping bhejein. Personal chats ke liye /secretary dekhein.'})
      return
    }
    if (peer!==access.chat || sender!==access.owner) return
    if (raw.chat.type==='private' && /^(?:[./]secretary|\/start bizChat-?\d+)$/i.test(raw.text || '')) {
      if (secretaryId) await secretary.refresh(secretaryId)
      if (access?.owner===sender) await api.sendMessage(peer,{message:'Secretary Mode • '+secretary.status()})
      return
    }
    if (!receive) {
      const bound=access
      const me={ id:sender,firstName:raw.from.first_name,lastName:raw.from.last_name,username:raw.from.username }
      receive=require('./commands').handler({...api,schedule},me,()=>!signal.aborted && access===bound,bound.chat,bot.username)
    }
    await receive({message:api.message(raw)})
  }
  async function poll() {
    let offset=0, failures=0
    while (!signal.aborted) {
      try {
        if (!bot) {
          const info=await api.call('getMe')
          if (!info?.is_bot || !/^[a-zA-Z0-9_]+$/.test(info.username)) throw Error('Invalid bot')
          bot=info
          try { load() } catch {
            state='error'
            notice='Check TELEGRAM_CHAT_ID, group TELEGRAM_OWNER_ID aur volume permissions.'
            return
          }
          secretary=createSecretary({api,bot,access:()=>access,signal,now,schedule,
            saveId:id=>{if (id!==secretaryId) persist(access,queue,id || null)}
          })
          if (secretaryId) void secretary.refresh(secretaryId)
          clock=setInterval(()=>flush().catch(()=>{}),15000)
          clock.unref()
          state='online'
          notice=''
        }
        const updates=await api.call('getUpdates',{offset,timeout:25,limit:30,allowed_updates:updatesWanted})
        if (signal.aborted) return
        failures=0
        state='online'
        notice=''
        for (const item of updates) {
          if (signal.aborted) return
          if (item.update_id<offset) continue
          offset=item.update_id+1
          // Keep long polling responsive while a download or media conversion runs.
          const work=item.message ? update(item.message) : secretary.handle(item)
          work.catch(()=>{notice='Reply or storage failed. Check bot permissions and volume.'})
        }
      } catch (err) {
        if (signal.aborted) return
        if ([401,404].includes(err.code)) {
          state='error'
          notice='BotFather token check karein aur restart karein.'
          return
        }
        state='retrying'
        notice=err.code===409 ? 'Webhook ya doosra poller active hai. Ek hi service chalayein.' : 'Telegram connection retry ho raha hai.'
        const seconds=Math.max(err.retryAfter || 0,Math.min(60,2**Math.min(6,++failures)))
        await sleep(seconds*1000,undefined,{signal}).catch(()=>{})
      }
    }
  }
  function start() {
    if (api || signal.aborted || !token) return
    if (!/^\d+:[A-Za-z0-9_-]{20,}$/.test(token)) {
      state='error'
      notice='TELEGRAM_BOT_TOKEN ka format check karein.'
      return
    }
    api=apiFactory(token,signal)
    state='connecting'
    notice=''
    poll().catch(()=>{state='error';notice='Telegram offline.'})
  }
  function stop() {
    controller.abort()
    secretary?.reset()
    clearInterval(clock)
    invitation=undefined
    state='offline'
  }
  return {start,stop,status,action,cancel,flush}
}

module.exports={ createBot, ...createBot() }
