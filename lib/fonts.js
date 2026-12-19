'use strict';

const DIVIDER = '▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬';

// Exact small-caps map shared by lib/haimiyamenu.js and lib/modernmenu.js
const SC = {
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
  j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
  s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
};

const sc = (t) => String(t).toLowerCase().replace(/[a-z]/g, (c) => SC[c]);


// Mathematical sans-serif bold (looks like a heavy, clean font inside WhatsApp text).
// Only letters and digits are mapped, so symbols such as & . : stay untouched.
// Never use it on command names: people copy and tap those, they must stay ASCII.
const boldCode = (c) => {
  if (c >= 65 && c <= 90) return 0x1d5d4 + (c - 65);
  if (c >= 97 && c <= 122) return 0x1d5ee + (c - 97);
  if (c >= 48 && c <= 57) return 0x1d7ec + (c - 48);
  return 0;
};
const bold = (t) => Array.from(String(t), (ch) => {
  const code = boldCode(ch.codePointAt(0));
  return code ? String.fromCodePoint(code) : ch;
}).join('');

function tree(items = [], opts = {}) {
  const list = Array.isArray(items)
    ? items.filter((x) => x !== null && x !== undefined && String(x).length > 0)
    : [];
  if (!list.length) return '';
  const indent = opts.indent || '';
  const wrapCode = Boolean(opts.code);
  const cmdPrefix = typeof opts.prefix === 'string' ? opts.prefix : '';
  return list
    .map((raw, idx) => {
      const branch = idx === list.length - 1 ? '└──' : '├──';
      let val = String(raw).trim();
      if (cmdPrefix && !val.startsWith(cmdPrefix) && !val.startsWith('`')) val = `${cmdPrefix}${val}`;
      if (wrapCode && !(val.startsWith('`') && val.endsWith('`'))) val = `\`${val}\``;
      return `${indent}${branch} ${val}`;
    })
    .join('\n');
}

function folder(title, items = [], opts = {}) {
  const meta = opts.meta ? ` ${opts.meta}` : '';
  const head = `📁 *${String(title || '').trim()}*${meta}`;
  const body = tree(items, opts);
  return body ? `${head}\n${body}` : head;
}

function hexList(items = []) {
  return (Array.isArray(items) ? items : [])
    .filter(Boolean)
    .map((item) => `⬡ *${sc(item)}*`)
    .join('\n');
}

module.exports = { SC, DIVIDER, sc, bold, tree, folder, hexList };
