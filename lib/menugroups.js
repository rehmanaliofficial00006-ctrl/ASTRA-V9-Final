'use strict';

const fs = require('fs');
const path = require('path');

const categories = require('./categories');
const JSON_PATH = path.join(__dirname, 'menugroups.json');

const DEFAULT_GROUPS = [
  { id: 'set', icon: '⚙️', label: 'ANTI & BOT SETTINGS', desc: 'Anti features, auto features, reply & bot customization' },
  { id: 'ai', icon: '🤖', label: 'AI COMMANDS', desc: 'AI chat, image generation, voice & character assistants' },
  { id: 'create', icon: '🎨', label: 'CREATE & EDIT', desc: 'Stickers, photo editing, makers, audio & video tools' },
  { id: 'dl', icon: '📥', label: 'DOWNLOADS', desc: 'Download videos, songs & media from platforms' },
  { id: 'find', icon: '🔎', label: 'SEARCH', desc: 'Search web, lyrics, dictionary, movies & stalkers' },
  { id: 'tools', icon: '🧰', label: 'TOOLS & UTILITIES', desc: 'Utilities, converters, OCR, PDF & study helpers' },
  { id: 'group', icon: '👥', label: 'GROUP MANAGEMENT', desc: 'Group moderation, tags, schedules & group stats' },
  { id: 'play', icon: '🎮', label: 'GAMES & RPG', desc: 'Chat games, trivia, RPG & economy commands' },
  { id: 'fun', icon: '😄', label: 'FUN & SHAYARI', desc: 'Jokes, shayari, quotes, anime & random fun' },
  { id: 'islam', icon: '🕌', label: 'ISLAMIC', desc: 'Quran, hadith, dua, prayer times & tasbeeh' },
  { id: 'info', icon: 'ℹ️', label: 'INFORMATION & PROFILE', desc: 'Bot info, profile, help, favorites & donate' },
  { id: 'vip', icon: '💎', label: 'PREMIUM', desc: 'Exclusive premium member commands' },
  { id: 'owner', icon: '👑', label: 'OWNER COMMANDS', desc: 'Owner-only maintenance, backups & control commands' },
];

const DEFAULT_SETTINGS_SECTIONS = [
  'GENERAL SETTINGS',
  'AUTO FEATURES',
  'REPLY SETTINGS',
  'ANTI FEATURES',
  'BOT CUSTOMIZATION',
];

const DEFAULT_SELECT_SECTIONS = [
  { title: '1️⃣ CORE & SETTINGS', ids: ['set', 'info'] },
  { title: '2️⃣ AI, MEDIA & SEARCH', ids: ['ai', 'dl', 'find'] },
  { title: '3️⃣ CREATE, TOOLS & FUN', ids: ['create', 'tools', 'fun', 'play', 'islam'] },
  { title: '4️⃣ GROUP & CONTROL', ids: ['group', 'vip', 'owner'] },
];

const DEFAULT_FOLDER_MAP = {
  set: 'set', settings: 'set',
  ai: 'ai',
  image: 'create', sticker: 'create', maker: 'create', audio: 'create', video: 'create', create: 'create',
  downloader: 'dl', download: 'dl', dl: 'dl',
  search: 'find', stalker: 'find', movies: 'find', find: 'find',
  tools: 'tools', tool: 'tools', study: 'tools', lifestyle: 'tools', rich: 'tools', channel: 'tools', zapi: 'tools', abdulapi: 'tools',
  group: 'group',
  game: 'play', games: 'play', rpg: 'play', play: 'play',
  fun: 'fun', shayari: 'fun', anime: 'fun',
  islam: 'islam', islamic: 'islam',
  info: 'info', main: 'info', profil: 'info', profile: 'info',
  premium: 'vip', vip: 'vip',
  owner: 'owner',
};

let _cache = null;

function loadConfig(forceReload = false) {
  if (_cache && !forceReload) return _cache;
  let raw = {};
  try {
    if (fs.existsSync(JSON_PATH)) raw = JSON.parse(fs.readFileSync(JSON_PATH, 'utf8'));
  } catch {
    raw = {};
  }
  if (!raw || typeof raw !== 'object') raw = {};

  // Keep the public order stable even if a deployment has partial metadata.
  const configured = Array.isArray(raw?.groups) ? raw.groups : [];
  const groups = DEFAULT_GROUPS.map(g => configured.find(item => item?.id === g.id) || g);
  const settingsSections = Array.isArray(raw.settingsSections) && raw.settingsSections.length ? raw.settingsSections : DEFAULT_SETTINGS_SECTIONS;
  const selectSections = Array.isArray(raw.selectSections) && raw.selectSections.length
    ? raw.selectSections.map((s) => ({ title: s.title || s.label, ids: s.ids || s.cats || s.groups || [] }))
    : DEFAULT_SELECT_SECTIONS;
  const defaults = { ...DEFAULT_FOLDER_MAP, ...(raw.default || {}) };
  const map = Object.create(null);
  if (raw.map && typeof raw.map === 'object') {
    for (const [k, v] of Object.entries(raw.map)) map[String(k).trim().toLowerCase()] = String(v).trim();
  }

  const groupMeta = new Map();
  const groupOrder = [];
  for (const g of groups) {
    const id = String(g.id).trim().toLowerCase();
    const fb = DEFAULT_GROUPS.find((d) => d.id === id) || {};
    groupOrder.push(id);
    groupMeta.set(id, { id, icon: g.icon || fb.icon || '📁', label: g.label || fb.label || id.toUpperCase(), desc: g.desc || fb.desc || '' });
  }

  const menuAliases = {};
  for (const id of groupOrder) menuAliases[id] = id;
  for (const [oldId, tgt] of Object.entries(defaults)) {
    if (groupMeta.has(tgt)) menuAliases[oldId.toLowerCase()] = tgt;
  }
  Object.assign(menuAliases, {
    settings: 'set', setting: 'set', anti: 'set', auto: 'set',
    downloads: 'dl', download: 'dl', downloader: 'dl',
    media: 'create', edit: 'create', games: 'play', game: 'play', rpg: 'play',
    islamic: 'islam', profile: 'info', profil: 'info', premium: 'vip',
  });

  _cache = { raw, groups: groupOrder.map((id) => groupMeta.get(id)), groupOrder, groupMeta, settingsSections, selectSections, defaults, map, menuAliases };
  return _cache;
}

function parseEntry(val) {
  if (!val) return null;
  const s = String(val).trim();
  const pipe = s.indexOf('|');
  if (pipe === -1) return { group: s.toLowerCase(), section: null };
  return { group: s.slice(0, pipe).trim().toLowerCase(), section: s.slice(pipe + 1).trim() || null };
}

// Display precedence mirrors bot.js. A group-only game is still a game.
function menuGroupOf(commandName, oldCategory = '', flags = {}) {
  const cfg = loadConfig();
  const cmd = String(commandName || '').trim().toLowerCase();
  const cat = categories.canon(oldCategory);
  if (flags.owner || cat === 'owner') return { group: 'owner', section: null };
  if (flags.premium || cat === 'premium' || cat === 'vip') return { group: 'vip', section: null };
  const mapped = parseEntry(cfg.map[cmd]);
  if (mapped && cfg.groupMeta.has(mapped.group)) return mapped;
  if (cat === 'group' && cmd.startsWith('anti')) return { group: 'set', section: 'ANTI FEATURES' };
  const group = cfg.defaults[cat] || cat;
  return { group: cfg.groupMeta.has(group) ? group : 'tools', section: null };
}

function groupForRoute(primary, plugin = {}, name = primary) {
  const file = String(plugin.__file || '').replace(/\\/g, '/');
  const hints = plugin.hints?.[name] || {};
  return menuGroupOf(primary, plugin.category, {
    owner: plugin.owner || hints.owner || file.includes('/plugins/owner/'),
    premium: plugin.premium || hints.premium || file.includes('/plugins/premium/'),
  }).group;
}

function resolveMenuGroup(input) {
  const cfg = loadConfig();
  const key = String(input || '').trim().toLowerCase();
  if (!key) return null;
  if (cfg.groupMeta.has(key)) return key;
  if (Object.hasOwn(cfg.menuAliases, key)) return cfg.menuAliases[key];
  return key;
}

const iconOf = (id) => (loadConfig().groupMeta.get(resolveMenuGroup(id)) || {}).icon || '📁';
const labelOf = (id) => (loadConfig().groupMeta.get(resolveMenuGroup(id)) || {}).label || String(id || 'OTHER').toUpperCase();
const descOf = (id) => (loadConfig().groupMeta.get(resolveMenuGroup(id)) || {}).desc || '';

function sortGroups(ids = []) {
  const rank = new Map(loadConfig().groupOrder.map((id, i) => [id, i]));
  return [...ids].sort((a, b) => (rank.has(a) ? rank.get(a) : 999) - (rank.has(b) ? rank.get(b) : 999) || String(a).localeCompare(String(b)));
}

function groupSetCommands(commandList = []) {
  const cfg = loadConfig();
  const buckets = new Map(cfg.settingsSections.map((s) => [s, []]));
  for (const item of commandList) {
    const cmd = typeof item === 'string' ? item : item && item.cmd;
    if (!cmd) continue;
    const info = menuGroupOf(cmd, 'set');
    const sec = info.section && buckets.has(info.section) ? info.section : 'GENERAL SETTINGS';
    buckets.get(sec).push(cmd);
  }
  return cfg.settingsSections
    .map((title) => ({ title, commands: [...new Set(buckets.get(title))].sort((a, b) => a.localeCompare(b)) }))
    .filter((b) => b.commands.length > 0);
}

module.exports = {
  JSON_PATH,
  loadConfig,
  menuGroupOf,
  classifyByRule37: menuGroupOf,
  groupForRoute,
  resolveMenuGroup,
  iconOf,
  labelOf,
  descOf,
  sortGroups,
  groupSetCommands,
  getSelectSections: () => loadConfig().selectSections,
  get groups() { return loadConfig().groups; },
  get groupOrder() { return loadConfig().groupOrder; },
  get settingsSections() { return loadConfig().settingsSections; },
  get selectSections() { return loadConfig().selectSections; },
  get defaults() { return loadConfig().defaults; },
};
