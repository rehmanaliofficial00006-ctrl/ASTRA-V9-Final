'use strict'

const groups = require('./menugroups')
const pad = (n, width = 2) => String(n).padStart(width, '0')

const ACRONYMS = new Set(['ai', 'rpg', 'vip', 'ocr', 'pdf'])
function titleCase(text) {
  return String(text)
    .toLowerCase()
    .replace(/[a-z]+/g, (word) => (ACRONYMS.has(word) ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)))
}


const {sc}=require('./fonts')
const rule='─────────────●∘'
const label=id=>groups.labelOf(id).replace(/ COMMANDS$/,'')
function header(info) {
  const t=Math.floor(process.uptime())
  const runtime=Math.floor(t/3600)+'h '+Math.floor(t%3600/60)+'m '+t%60+'s'
  return [
    '╭── 〔 *'+info.botname.toUpperCase()+'* 〕 ─●∘',
    '├✦ *Owner:* '+info.owner,
    '├✦ *Commands:* '+info.total,
    '├✦ *Runtime:* '+runtime,
    '├✦ *Prefix:* '+info.prefix,
    '├✦ *Mode:* '+info.mode,
    '├✦ *Version:* '+info.versi,
    '╰'+rule
  ].join('\n')
}
function categoryList(entries) {
  return categoryHeading('categories')+'\n'+[...entries.keys()].map(id=>'┋ ⬡ *'+sc(label(id))+'*').join('\n')+'\n╰'+rule
}
function categoryHeading(id) {
  return '`『 '+label(id)+' 』`\n╭'+rule
}
function numberedRows(names,prefix,compact=false) {
  return names.map(n=>compact?'┋⬡ '+sc(n):'┋ ⬡ *'+sc(n)+'*')
}
function categoryFooter() {return '╰'+rule}
// A section is { head, cont, rows, foot }. Whole sections stay together when they
// fit. Longer ones break only between rows and repeat `cont` on every new part.
function pack(head, sections, limit) {
  const parts = []
  let current = head || ''
  const flush = () => { if (current) parts.push(current); current = '' }
  const add = (block) => {
    if (block.length > limit) throw new RangeError('Menu row exceeds text budget')
    if (current && current.length + 2 + block.length > limit) flush()
    current += (current ? '\n\n' : '') + block
  }
  for (const { head: top, cont, rows, foot = '' } of sections) {
    let lines = [top]
    let length = top.length
    let wrote = false
    for (const row of rows) {
      if (wrote && length + 1 + row.length + (foot ? foot.length + 1 : 0) > limit) {
        add(lines.join('\n'))
        lines = [cont || top]
        length = lines[0].length
        wrote = false
      }
      lines.push(row)
      length += row.length + 1
      wrote = true
    }
    if (foot) lines.push(foot)
    add(lines.join('\n'))
  }
  flush()
  return parts
}

// Rows for the WhatsApp "select" list. WhatsApp caps titles (24) and descriptions (72).
function selectSections(entries, prefix, clip) {
  const out = []
  const used = new Set()
  const row = (id) => {
    const names = entries.get(id)
    used.add(id)
    return {
      title: clip(`⬡ ${sc(label(id))}`, 24, '…'),
      description: clip(`${names.length} commands · ${groups.descOf(id)}`, 72, '…'),
      id: `${prefix}menu ${id}`,
    }
  }
  for (const { title, ids } of groups.getSelectSections()) {
    const rows = ids.filter((id) => entries.has(id) && entries.get(id).length).map(row)
    if (rows.length) out.push({ title: clip(title.replace(/^[^A-Za-z]+/, ""), 24, '…'), rows })
  }
  // Categories that are not in any configured section still stay selectable.
  const rest = [...entries.keys()].filter((id) => !used.has(id) && entries.get(id).length).map(row)
  if (rest.length) out.push({ title: 'More', rows: rest })
  out.push({
    title: 'EVERYTHING',
    rows: [{ title: '⬡ ᴀʟʟ ᴄᴏᴍᴍᴀɴᴅꜱ', description: 'Every command, in order', id: `${prefix}allmenu` }],
  })
  return out
}

module.exports = { header, categoryList, categoryHeading, numberedRows, categoryFooter, pack, selectSections, titleCase, pad }
