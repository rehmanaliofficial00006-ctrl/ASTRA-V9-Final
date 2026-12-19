'use strict'
const fs=require('node:fs'),os=require('node:os'),state=require('./store')
const symbols=['🟢','🟡','🔵','🔴','⚪']
function status(n,p) {
  if(!p||typeof p.run!=='function') return 3
  if(require('../webadmin').blocked(p,n,false))return 4
  const h=require('../cmdstats').evidence(n)
  if(h?.lastFailAt && h.lastFailAt>=(h.lastOkAt||0))return 3
  if((p.apiKeyName && p.apiKeyName.split(' + ').some(part => !part.split(' OR ').some(key => process.env[key]?.trim())))||(n==='apistatus'&&!require('../abdulapi').getSyncState().hasKey))return 1
  if(h?.lastOkAt)return 0
  return 2
}
function metrics(){
  const m=process.memoryUsage(),cpu=process.cpuUsage()
  return {rss:Math.round(m.rss/1048576),heap:Math.round(m.heapUsed/1048576),cpu:+((cpu.user+cpu.system)/1e4/Math.max(process.uptime(),.01)).toFixed(1),cores:os.availableParallelism()}
}
async function run(ctx,map,op,target) {
  if(!ctx.isOwner)return ctx.reply(require('./words').t(ctx,'owner'))
  const panel=require('../webadmin'),s=metrics()
  let text
  if (ctx.command === 'autofix') {
    const cs = require('../cmdstats')
    if (!target || !map.has(target)) return ctx.reply(ctx.prefix+'autofix <command> [enable]')
    if (ctx.args[1] === 'enable' && cs.isAutoDisabled(target)) {
      cs.enableCommand(target)
      return ctx.reply(target+' · Automatic block cleared. Check with '+ctx.prefix+'cmdhealth '+target)
    }
  }
  switch(op){
    case 'storage':{
      const f=fs.statfsSync(require('../atomic').resolveDbPath())
      text='Disk free  '+(f.bavail*f.bsize/1073741824).toFixed(2)+' GiB';break
    }
    case 'systeminfo':text='Node '+process.version+'  ·  '+os.platform()+'\nRAM '+s.rss+' MiB / Heap '+s.heap+' MiB\nCPU avg '+s.cpu+'%  ·  '+s.cores+' cores';break
    case 'dependencies':{
      const missing=Object.keys(require('../../package.json').dependencies).filter(n=>!fs.existsSync(require('path').join(__dirname,'../../node_modules',n,'package.json')))
      text='Missing packages  '+(missing.join(', ')||'0');break
    }
    case 'apistatus':{
      const a=require('../abdulapi').getSyncState()
      text='Abdul API  '+(a.hasKey&&a.configured?(a.lastSyncOk?'Sync OK':a.lastSyncAt?'Sync failed':'Sync pending'):'🟡 ABDUL_API_URL / ABDUL_API_KEY')+'\nTools  '+a.totalDiscovered;break
    }
    case 'pluginstatus': text=map.catalog.length+' plugins  ·  '+map.size+' commands';break
    case 'errors':text=panel.recentErrors().map(e=>new Date(e.t).toISOString()+'  '+e.cmd+'  '+e.msg).join('\n')||'0 errors';break
    case 'clearerrors':panel.clearErrors();text='0 errors';break
    case 'maintenance':
      if(!['on','off'].includes(target))return ctx.reply(ctx.prefix+'maintenance on|off')
      text='Maintenance  '+(require('../maint').set(target==='on',ctx.args.slice(1).join(' ')).enabled?'ON':'OFF');break
    case 'backup':state.flush();text=require('../backup').saveBackupLocally()?'Backup ✓':'Backup failed';break
    case 'reloadplugins':{
      const r=await ctx.reloadPlugins();text='Loaded  '+r.loaded+'  ·  Failed  '+r.failed.length;break
    }
    case 'cleartemp':text='Temporary files removed  '+state.cleanup();break
    case 'clearcache':delete map.menuIndex;text='Menu cache cleared';break
    case 'cacheinfo':text='Menu  '+(map.menuIndex?.displayNames.length||0)+'  ·  Rate limits  '+state.active.size;break
    case 'refreshmenu':delete map.menuIndex;require('../menugroups').loadConfig(true);text='Menu  '+require('./registry').index(map).displayNames.length;break
    case 'checkcmd':case 'health':{
      const counts=symbols.map(()=>0),labels=['Last run completed','Missing configuration','Unverified','Failed / unavailable','Disabled']
      if(target){
        const n=status(target,map.get(target))
        text=symbols[n]+' '+target+'  ·  '+labels[n]
      }else{
        for(const [n,p] of map)counts[status(n,p)]++
        text=labels.map((l,i)=>symbols[i]+' '+l+'   '+counts[i]).join('\n')
      }
      break
    }
    default:throw Error('Unknown diagnostic')
  }
  return ctx.reply(text)
}
module.exports={run,metrics,status,symbols}
