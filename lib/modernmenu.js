'use strict'

const fs = require('node:fs')
const path = require('node:path')
const groups = require('./menugroups')
const { accessKey } = require('./menu-actions')
const { index } = require('./v8/registry')
const named = require('./name-banner')
const astra = require('./astramenu')
const defaultArt = fs.readFileSync(path.join(__dirname, '../assets/astra-menu.jpg'))
const cards = require('./v8/cards')
const state = require('./v8/store')
const version = require('../package.json').version

// Count UTF-16 units before selecting a single text or document payload.
const MAX_TEXT = 65000
const MAX_CAPTION = 1000
// The bundled legacy JPEG has its own large title and an obsolete v4 version
// baked into it. Use the current theme for that asset and honor custom uploads.
const STOCK_BANNER = '31515ab20ac772594cbe740d61e4c428edd5d91b3a07b8e826632eeda94881e2'
let cachedBanner
function clearBannerCache() { cachedBanner = undefined }
function banner() {
  if (cachedBanner !== undefined) return cachedBanner
  for (const f of ['media/menu_banner.jpg', '../media/thumbnail.jpg']) {
    try {
      const buf = fs.readFileSync(path.join(__dirname, f))
      const hash = require('node:crypto').createHash('sha256').update(buf).digest('hex')
      return (cachedBanner = hash === STOCK_BANNER ? null : buf)
    } catch {}
  }
  return (cachedBanner = null)
}

// Legacy plugins receive the post-override catalog rather than the dispatch Map.
function fromCatalog(catalog) {
  if (catalog instanceof Map) return catalog
  const map = new Map()
  for (const plugin of catalog || []) {
    if (!plugin || plugin.hook) continue
    for (const name of [].concat(plugin.command || [])) {
      if (typeof name === 'string' && name.trim()) map.set(name.trim().toLowerCase(), plugin)
    }
  }
  return map
}

function menuGroups(map, extra = []) {
  const idx = index(map)
  const result = new Map(idx.displayGroups)
  // Optional API names are resolved after plugins, just like bot.js. Never mutate
  // the cached registry when an endpoint is added, disabled or removed.
  const added = new Set()
  const tools = new Map()
  const changed = new Set()
  for (const [key, plugin] of extra) {
    const name = typeof key === 'string' ? key.trim().toLowerCase() : ''
    if (!plugin || !name || map.has(name) || added.has(name) || /\s/.test(name) || name.length > 96) continue
    const id = groups.groupForRoute(plugin.name || name, plugin, name)
    const tool = String(plugin.name || name).trim().toLowerCase()
    const toolKey = tool + '\0' + accessKey(plugin, name, id)
    if (!tools.has(toolKey) || name === tool) tools.set(toolKey, {id, name})
    added.add(name)
  }
  for (const { id, name } of tools.values()) {
    if (!changed.has(id)) result.set(id, result.get(id).slice())
    result.get(id).push(name)
    changed.add(id)
  }
  for (const id of changed) result.get(id).sort()
  return result
}

function liveGroups(map) {
  let extra = []
  try { extra = require('./apicommands').menuEntries() } catch {}
  return menuGroups(map, extra)
}

// Keep whole categories together whenever possible. Oversized categories break
// only at row boundaries and carry a heading on every continuation.
function pack(head, sections, limit = MAX_TEXT) {
  const parts = []
  let current = head
  function append(block) {
    if (block.length > limit) throw new RangeError('Menu row exceeds text budget')
    if (current && current.length + 2 + block.length > limit) {
      parts.push(current)
      current = ''
    }
    current += (current ? '\n\n' : '') + block
  }
  for (const { title, count, rows } of sections) {
    const heading = `${title} (${count})`
    let lines = [heading]
    let length = heading.length
    for (const row of rows) {
      if (length + 1 + row.length > limit && lines.length > 1) {
        append(lines.join('\n'))
        lines = [title + ' · continued']
        length = lines[0].length
      }
      lines.push(row)
      length += row.length + 1
    }
    append(lines.join('\n'))
  }
  if (current) parts.push(current)
  return parts
}

function clean(value, length) {
  return cards.clip(String(value || '').replace(/[\r\n\t*_~`]+/g, ' ').replace(/\s+/g, ' ').trim(), length, '…')
}

function profile(ctx, entries) {
  let custom = {}
  try { custom = require('./botcustom').st.data || {} } catch {}
  const name = named.displayName(ctx)
  const status = ctx.isOwner ? 'Owner' : ctx.isPremium ? 'Premium' : ctx.isAdmin ? 'Admin' : 'Active'
  const botname = clean(custom.botname || ctx.config?.botName || global.botname || process.env.BOT_NAME, 40) || 'ASTRA BOT'
  return {
    botname, name, status, versi: version,
    owner:clean(custom.ownername || ctx.config?.ownerName || global.ownername || ctx.config?.stickerAuthor,40) || 'AbdulRehman',
    mode:ctx.settings?.mode || require('./mode').getMode(),
    prefix:ctx.prefix ?? ctx.config?.prefix ?? '.',
    total: [...entries.values()].reduce((n, names) => n + names.length, 0),
    categories: entries.size,
    desc: clean(custom.botdesc || ctx.config?.botdesc || process.env.BOT_DESC, 80),
    bio: clean(custom.bio || ctx.config?.bio || process.env.BOT_BIO, 80),
    caption: clean(state.data.defaults.caption, 80),
  }
}

async function artwork(ctx, info, theme) {
  if (ctx.textOnly || (!ctx.preview && state.data.defaults.style === 'text')) return
  const fallback = banner()
  if (!ctx.preview) return named.render(info,fs.existsSync(cards.bgFile('menu')) ? cards.bgFile('menu') : undefined).catch(()=>named.render(info))
  try {
    return await cards.render(ctx, ctx.sock.user?.id || ctx.sock.user?.jid, {
      painter: require('./menucard').draw,
      theme, bg: 'menu', backdrop: fs.existsSync(cards.bgFile('menu')) ? cards.bgFile('menu') : fallback, title: info.botname,
      subtitle: 'Command Center', detail: `${info.name}   ·   ${info.status}`,
      stats: [[Number(info.total).toLocaleString('en-US'), 'Commands'], [String(info.categories), 'Categories'], ['v' + version, 'Version']],
      hint: `Category chunein  ·  ${ctx.prefix ?? ctx.config?.prefix ?? '.'}menu 1     Sab kuch  ·  ${ctx.prefix ?? ctx.config?.prefix ?? '.'}allmenu`,
      initials: info.botname.split(/\s+/).map(s => Array.from(s)[0]).slice(0, 2).join('').toUpperCase(),
    }) || fallback
  } catch { return fallback }
}

// Words that mean "no single category". `all` and `text` are handled by the callers.
function categoryFilter(target) {
  target = String(target || '').trim().toLowerCase()
  if (/^\d+$/.test(target)) return groups.groupOrder[Number(target) - 1] || target
  return /^(all|aliases|list|tags|text|normal|biasa)$/.test(target) ? '' : target
}

function canSelect(ctx) {
  return !ctx.textOnly && !ctx.preview && ctx.config?.richMode !== false &&
    state.data.defaults.style !== 'text' && typeof ctx.sock.sendButtons === 'function'
}

// WhatsApp's native "select" list. Returns false when it cannot be delivered so the
// caller can fall back to a plain image or text message.
async function sendSelect(ctx, { image, text, sections, prefix }) {
  const foot = ''
  const buttons = [{
    name: 'single_select',
    buttonParamsJson: JSON.stringify({ title: 'Select Category', sections }),
  }]
  try {
    const r = await ctx.sock.sendButtons(ctx.from, {
      text, footer: foot, buttons, __menuHandled: true, ...(image ? { image } : {}),
    }, { quoted: ctx.msg })
    return r !== false
  } catch { return false }
}

async function send(ctx, map, { only, theme, all } = {}) {
  map ||= fromCatalog(ctx.plugins || global.__vanPlugins?.())
  const full = liveGroups(map)
  const ids = [...full.keys()]
  const prefix = ctx.prefix ?? ctx.config?.prefix ?? '.'
  const info = profile(ctx, full)
  const limit = MAX_TEXT
  const post = (content, quoted) => {
    let contextInfo = content.contextInfo
    if (quoted) {
      try { contextInfo = require('./channelctx').channelContext(contextInfo, { isMenu: true }) } catch {}
    }
    return ctx.sock.sendMessage(ctx.from, { ...content, contextInfo, __menuHandled: true },
      quoted ? { quoted: ctx.msg } : {})
  }
  const deliver = async (text, image) => {
    // Keep a single WhatsApp payload even if optional providers grow the catalog.
    let payload
    if(image && text.length<=MAX_CAPTION) payload={image,caption:text}
    else if(text.length<=limit) {
      payload={text,linkPreview:null}
      if(image) {
        const thumb=await require('sharp')(image).resize({width:560}).jpeg({quality:75}).toBuffer()
        payload.contextInfo={externalAdReply:{title:info.botname,body:info.name,mediaType:1,renderLargerThumbnail:true,thumbnail:thumb}}
      }
    } else payload={document:Buffer.from(text),mimetype:'text/plain',fileName:'ASTRA-Menu.txt',caption:astra.header(info)}
    if(await post(payload,true)===false)throw Error('Menu delivery failed')
    return true
  }
  const section=(id,names,compact=false)=>[
    astra.categoryHeading(id),...astra.numberedRows(names,prefix,compact),astra.categoryFooter()
  ].join('\n')
  // Categories accept both numeric and named shortcuts.
  if (only) {
    let id = /^\d+$/.test(String(only)) ? ids[Number(only) - 1] : groups.resolveMenuGroup(only)
    let names = full.get(id)
    if (!names) {
      const tag = index(map).displayCategories.get(String(only).replace(/^tag-/, ''))
      if (!tag?.length) return ctx.reply(`Category nahi mili. Category list ke liye ${prefix}menu bhejein.`)
      id = String(only).replace(/^tag-/, '')
      names = tag
    }
    return deliver(section(id,names))
  }

  const head = astra.header(info)
  const image = await artwork(ctx, info, theme || cards.number(state.user(ctx.sender).theme) || cards.number(state.data.defaults.theme) || 1)

  // Theme preview: the card only.
  if (ctx.preview) {
    if (image) return post({ image, caption: head }, true)
    return deliver(head)
  }

  if (all) {
    const entries=[...full].filter(([,names])=>names.length)
    const build=compact=>[head,...entries.map(([id,names])=>section(id,names,compact))].join('\n\n')
    let text=build(false)
    if(text.length>limit)text=build(true)
    return deliver(text,image)
  }
  const text = head+'\n\n'+astra.categoryList(full)+'\n'+prefix+'menu ai  ·  '+prefix+'allmenu'
  if (canSelect(ctx) && await sendSelect(ctx,{
    image,text,sections:astra.selectSections(full,prefix,cards.clip),prefix
  })) return true
  if(image && text.length<=MAX_CAPTION) {
    try { if(await post({image,caption:text},true)!==false)return true } catch {}
  }
  return deliver(text)
}

module.exports = { send, categoryFilter, menuGroups, liveGroups, pack, fromCatalog, clearBannerCache, MAX_TEXT }
