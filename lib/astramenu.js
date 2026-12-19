'use strict'

const groups = require('./menugroups')
const LINE = '━━━━━━━━━━━━━━━━━━━━'
const pad = (n, width = 2) => String(n).padStart(width, '0')

const ACRONYMS = new Set(['ai', 'rpg', 'vip', 'ocr', 'pdf'])
function titleCase(text) {
  return String(text)
    .toLowerCase()
    .replace(/[a-z]+/g, (word) => (ACRONYMS.has(word) ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)))
}


function header(info) {
  const desc = info.desc || 'Your WhatsApp assistant for AI, tools and games.'
  const bio = info.bio || 'Built by AbdulRehman ✦'
  return [
    '*' + info.botname.toUpperCase() + '*',
    '*Description*  ' + desc,
    '*Bio*  ' + bio,
    '*User*  ' + info.name + ' · ' + info.status,
    info.caption && ![desc,bio].includes(info.caption) ? info.caption : ''
  ].filter(Boolean).join('\n')
}
function categoryList(entries) {
  return [LINE,...[...entries.keys()].map(id => '◇  *'+titleCase(groups.labelOf(id))+'*'),LINE].join('\n')
}
function categoryHeading(id,count) {
  return '*'+titleCase(groups.labelOf(id))+'*\n'+count+' commands\n'+LINE
}
function numberedRows(names,prefix) {
  return names.map(n=>'◇  '+prefix+n)
}
function categoryFooter(position,total,prefix) {
  const nav = [position>1 && '‹ '+prefix+'menu '+(position-1), prefix+'menu', position<total && prefix+'menu '+(position+1)]
  return LINE+'\n'+nav.filter(Boolean).join('   ·   ')
}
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
      title: clip(`◇ ${id === 'info' ? 'Info & Profile' : titleCase(groups.labelOf(id))}`, 24, '…'),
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
    rows: [{ title: '◇ All Commands', description: 'Every command, in order', id: `${prefix}allmenu` }],
  })
  return out
}

module.exports = { header, categoryList, categoryHeading, numberedRows, categoryFooter, pack, selectSections, titleCase, pad }
