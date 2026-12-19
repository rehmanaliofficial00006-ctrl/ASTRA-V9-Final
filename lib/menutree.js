'use strict';

const menuGroups = require('./menugroups');

let _runtimeStyle = null;

function readBotCustom() {
  try { return require('./botcustom').st.data; } catch { return {}; }
}

function getMenuStyle() {
  if (_runtimeStyle) return _runtimeStyle;
  if (process.env.MENU_STYLE) return String(process.env.MENU_STYLE).toLowerCase() === 'classic' ? 'classic' : 'tree';
  const cfg = readBotCustom();
  if (cfg && typeof cfg.menuStyle === 'string') return cfg.menuStyle.toLowerCase() === 'classic' ? 'classic' : 'tree';
  return 'tree';
}

function setMenuStyle(style, persist = true) {
  const norm = String(style || '').toLowerCase() === 'classic' ? 'classic' : 'tree';
  _runtimeStyle = norm;
  if (persist) {
    try {
      const bc = require('./botcustom');
      if (bc && typeof bc.savePatch === 'function') bc.savePatch({ menuStyle: norm });
    } catch {}
  }
  return norm;
}

// Keep every trigger intact. Both legacy style preferences now use compact rows.
function formatSection(id, names, prefix, style) {
  const width = style === 'classic' ? 29 : 34;
  const rows = [];
  let row = '';
  for (const name of names) {
    const token = prefix + name;
    if (row && row.length + 3 + token.length > width) {
      rows.push(row);
      row = '';
    }
    row += (row ? ' | ' : '') + token;
  }
  if (row) rows.push(row);
  const title = `${menuGroups.iconOf(id)} *${menuGroups.labelOf(id)}*`;
  return { title, count: names.length, rows };
}

function renderTreeSection(category, cmds = [], prefix = '.', opts = {}) {
  const names = [...new Set(cmds.map(c => String(c || '').trim().toLowerCase()).filter(Boolean))].sort();
  const { title, count, rows } = formatSection(category, names, prefix, opts.style || getMenuStyle());
  return [`${title} (${count})`, ...rows].join('\n');
}

module.exports = { getMenuStyle, setMenuStyle, formatSection, renderTreeSection };
