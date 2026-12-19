'use strict'
const start=performance.now()
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { registerPlugins, triggers } = require('../lib/plugin-registry')
const root = path.resolve(__dirname, '..')
const dir = path.join(root, 'plugins')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'abdul-commands-'))
const cwd = process.cwd()
process.chdir(tmp)
process.env.DATA_DIR = tmp
process.env.OWNER_NUMBER = '923000000000'
process.env.YTDLP_AUTO_INSTALL = '0'
// This runs in its own process. No WhatsApp connection or provider traffic.
require('node:net').Socket.prototype.connect = function () { throw new Error('Offline test') }

async function main() {
  const plugins = new Map(), hooks = [], found = []
  const cats = require('../lib/categories')
  const reg = require('../lib/adapter/modreg')
  global.__vanPlugins = () => [...new Set(plugins.values())]
  for (const file of fs.readdirSync(dir, { recursive: true }).sort()) {
    if (!file.endsWith('.js') || file.split(path.sep).some(s => s.startsWith('.'))) continue
    const full = path.join(dir, file)
    const plugin = require(full)
    if (plugin.hook) {
      assert.ok(plugin.passive || plugin.onParticipants || plugin.init, file)
    } else {
      assert.equal(typeof plugin.run, 'function', file)
      triggers(plugin)
      plugin.category = cats.canon(plugin.category)
    }
    found.push({ file, full, plugin, hook: plugin.hook })
  }
  registerPlugins(found, plugins, hooks, dir)

  const t=performance.now()-start
  const rows=[...plugins].map(([c,m])=>[c,path.relative(root,m.__file).split(path.sep).join('/'),m.category,['owner','admin','group','botAdmin','premium'].filter(k=>m[k]).join(','),m.desc,m.usage])
  const ctx={command:'ping',sock:{sendMessage:async()=>({key:{}}),ws:{ping:0}},prefix:'.',msg:{key:{}},reply:async()=>{},react:async()=>{},sender:'test',from:'test',text:'',args:[],config:require('../config'),plugins:[...new Set(plugins.values())]}
  const measurements=[]
  for(let i=0;i<100;i++){
    const a=performance.now()
    ctx.plugins=plugins.catalog||[...new Set(plugins.values())]
    await plugins.get('ping').run(ctx)
    measurements.push(performance.now()-a)
  }
  measurements.sort((a,b)=>a-b)
  const result={loadMs:t,rssMiB:process.memoryUsage().rss/1048576,pingMedianMs:measurements[50],pingP95Ms:measurements[95],count:plugins.size}
  console.log(result)
  fs.writeFileSync(path.join(root,process.argv[2]+'.json'),JSON.stringify({result,rows}))
}
main().then(() => finish(0), e => { console.error(e); finish(1) })
function finish(code) {
  // Database shutdown handlers must flush inside the disposable directory first.
  process.once('exit', () => {
    process.chdir(cwd)
    fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 3 })
  })
  process.exit(code)
}
