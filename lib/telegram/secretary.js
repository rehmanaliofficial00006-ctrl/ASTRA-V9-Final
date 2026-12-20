'use strict'

// Telegram selects the eligible private chats. Only the paired account may issue commands.
function createSecretary({api, bot, access, saveId, schedule, now, signal}) {
  let connection, lookup, revision=0, issue=''
  const seen=new Set()
  const pending=new Map()
  const owner=()=>{
    const a=access()
    return a && a.chat===a.owner ? a.owner : undefined
  }

  function status() {
    if (!owner()) return 'Pehle apni private bot chat pair karein.'
    if (issue) return issue
    if (connection?.enabled) return connection.allowed
      ? 'Connected. Selected private chat mein .ping bhejein. Reply ke liye pichhle 24 ghanton mein incoming message zaroori hai.'
      : 'Connected. Telegram mein bot ki Reply permission on karein.'
    if (connection) return 'Disconnected. Settings → Chat Automation se bot dobara connect karein.'
    return bot.can_connect_to_business
      ? 'Telegram Settings → Chat Automation mein is bot ko connect karein. Private chats select karke Reply permission dein.'
      : 'BotFather mein Secretary Mode on karein. Phir Settings → Chat Automation se bot connect karein aur Reply permission dein.'
  }

  function reset() {
    revision++
    connection=lookup=undefined
    issue=''
    seen.clear()
    pending.clear()
  }

  function change(info) {
    const user=owner()
    if (!user || !info?.id || typeof info.id!=='string' || String(info.user?.id)!==user || info.user.is_bot) return
    if (connection && info.id!==connection.id && info.is_enabled!==true) return
    const enabled=info.is_enabled===true
    const allowed=enabled && info.rights?.can_reply===true
    revision++
    issue=''
    for (const [key,work] of pending) {
      if (work.id!==info.id || !allowed) pending.delete(key)
    }
    connection={id:info.id,enabled,allowed,user,checked:now()}
    saveId(enabled ? info.id : undefined)
  }

  // Recheck stored IDs after a restart. A late response cannot undo a revocation.
  async function refresh(id) {
    if (!id || !owner() || signal.aborted) return
    if (lookup?.id===id && lookup.revision===revision) return lookup.task
    const version=revision
    const task=api.call('getBusinessConnection',{business_connection_id:id}).then(info=>{
      if (version!==revision || signal.aborted) return
      if (info?.id!==id || String(info.user?.id)!==owner()) throw Error('Unknown connection')
      change(info)
    }).catch(()=>{
      if (version!==revision || signal.aborted) return
      if (connection && connection.id!==id) return
      pending.clear()
      connection=undefined
      issue='Connection verify nahi hua. Telegram mein bot access check karein.'
    })
    lookup={id,task,revision:version}
    try { await task } finally { if (lookup?.task===task) lookup=undefined }
  }

  const keyOf=(id,chat,msg)=>JSON.stringify([id,String(chat),msg])
  function invalidate(event) {
    const id=event.business_connection_id
    const ids=event.message_ids || [event.message_id]
    for (const msg of ids) pending.delete(keyOf(id,event.chat?.id,msg))
  }

  async function run(raw) {
    const user=owner()
    const id=raw.business_connection_id
    if (!user || typeof id!=='string' || !id || raw.chat?.type!=='private' ||
        String(raw.from?.id)!==user || raw.from.is_bot || raw.sender_business_bot ||
        raw.sender_chat || raw.via_bot || raw.forward_origin || raw.is_from_offline ||
        raw.has_protected_content || !/^[./][a-z0-9_-]/i.test(raw.text || raw.caption || '')) return
    const peer=String(raw.chat.id)
    if (peer===user || !/^[1-9]\d{0,15}$/.test(peer) || !Number.isSafeInteger(raw.message_id)) return
    const key=keyOf(id,peer,raw.message_id)
    if (signal.aborted || seen.has(key) || pending.size>=3) return
    seen.add(key)
    if (seen.size>512) seen.delete(seen.values().next().value)
    const work={id}
    pending.set(key,work)
    const active=()=>!signal.aborted && pending.get(key)===work && owner()===user &&
      connection?.id===id && connection.user===user && connection.allowed
    try {
      if (!connection || connection.id!==id || now()-connection.checked>60000) await refresh(id)
      if (!active()) return
      const transport=api.forBusiness(id,peer,active)
      // Only explicit bookmarks and reminders use the owner's private bot conversation.
      transport.savePrivate=(dest,data)=>{
        if (!active() || dest!==user) throw Error('Invalid bookmark')
        return api.sendMessage(user,data)
      }
      transport.schedule=(dest,text,seconds)=>{
        if (!active() || dest!==peer) throw Error('Invalid reminder')
        schedule(user,text,seconds)
      }
      const me={id:user,firstName:raw.from.first_name,lastName:raw.from.last_name,username:raw.from.username}
      const receive=require('./commands').handler(transport,me,active,peer,bot.username)
      await receive({message:api.message(raw)})
    } finally {
      if (pending.get(key)===work) pending.delete(key)
    }
  }

  async function handle(item) {
    if (item.business_connection) change(item.business_connection)
    else if (item.edited_business_message) invalidate(item.edited_business_message)
    else if (item.deleted_business_messages) invalidate(item.deleted_business_messages)
    else if (item.business_message) return run(item.business_message)
  }
  return {status,handle,reset,refresh}
}

module.exports={ createSecretary }
