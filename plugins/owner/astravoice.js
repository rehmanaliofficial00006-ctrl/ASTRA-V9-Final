'use strict'
const api = require('../../lib/astra-providers')
const {localVoice}=require('../../lib/local-voice')
module.exports = {
  name:'astravoice', command:['astravoice','fishsay'], category:'owner', owner:true, apiKeyName:'FISHAUDIO_API_KEY',
  desc:'Fish Audio or free local English speech (owner only; Fish may use credits)',
  usage:'.astravoice <text> OR .astravoice local|<text> OR .astravoice <voice-id>|<text>',
  example:'.astravoice Hello from Astra V9',
  async run(ctx) {
    if (!ctx.isOwner) return ctx.reply('🔒 Sirf owner ke liye.')
    const p = ctx.prefix || '.'
    let input = String(ctx.text || '').trim()
    let voice = '', localOnly = false
    if (input.includes('|')) {
      const i = input.indexOf('|')
      voice = input.slice(0,i).trim()
      input = input.slice(i+1).trim()
      if (voice.toLowerCase()==='local') {voice='';localOnly=true}
      else if (!/^[0-9a-f]{32}$/i.test(voice)) return ctx.reply('Voice ID 32 hexadecimal characters hona chahiye. Apni permitted Fish Audio voice ID use karein.')
    }
    if (!input || input.length > 1000) return ctx.reply('Istemal: ' + p + 'astravoice <text> (max 1000 characters). Fish Audio credits use ho sakte hain.')
    const send = async audio => {
      try {return await ctx.sock.sendMessage(ctx.from,{audio,mimetype:'audio/mpeg',ptt:false},{quoted:ctx.msg})}
      catch {return ctx.reply('❌ Voice generated, lekin WhatsApp upload fail hua.') }
    }
    const sendLocal = async () => {
      let audio
      try { audio = await localVoice(input) }
      catch {return ctx.reply('❌ Free local voice unavailable. FFmpeg with libflite + libmp3lame and English/ASCII text required.')}
      await ctx.reply('🔊 Free local synthetic voice (FFmpeg, English voice; not Fish Audio).')
      return send(audio)
    }
    if (localOnly) return sendLocal()
    let audio
    try { audio = await api.tts(input,voice) }
    catch(err) {
      if (!voice && !process.env.FISHAUDIO_VOICE_ID && process.env.FISHAUDIO_LOCAL_FALLBACK!=='0' &&
          ['billing','quota','missing'].includes(err?.providerCode)) {
        await ctx.reply(api.errorMessage(err)+' Trying free local voice instead.')
        return sendLocal()
      }
      return ctx.reply(api.errorMessage(err)+' Free English voice: '+p+'astravoice local|Hello')
    }
    return send(audio)
  },
}
