'use strict'

const fs = require('node:fs')
const path = require('node:path')
const website = require('../apihub/website')
const css = fs.readFileSync(path.join(__dirname, 'portal.css'), 'utf8')
const icons = {
  pulse:'M2 12h5l3-9 4 18 3-9h5',
  admin:'M7 10V7a5 5 0 0 1 10 0v3M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1M12 14v3',
  link:'M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7 7l1.7-1.7',
  qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3v4M17 21h4v-4M21 14h.01',
  phone:'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1M11 18.5h2',
  gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C11 0 4 2 6 6c1 2 4 2 6 2ZM12 8c1-8 8-6 6-2-1 2-4 2-6 2Z',
  activity:'M5 3h14v7H5zM5 14h14v7H5zM8 6.5h.1M8 17.5h.1',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
  arrow:'M5 12h14m-6-6 6 6-6 6',
  next:'m9 5 7 7-7 7', prev:'m15 5-7 7 7 7',
  settings:'M4 7h3m4 0h9M4 17h9m4 0h3M7 5h4v4H7zM13 15h4v4h-4z'
}
function icon(name) {
  return '<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" fill="none" aria-hidden="true"><path d="'+icons[name]+'"/></svg>'
}
const brand = '<svg aria-hidden="true" width="39" height="39" viewBox="0 0 40 40" fill="currentColor"><path d="M20 0C23 15 25 17 40 20 25 23 23 25 20 40 17 25 15 23 0 20 15 17 17 15 20 0Z"/><path d="M32 0q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7Z"/><path d="M7 26q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z"/></svg>'

function dock() {
  return `<section class="site-toolbar" aria-label="Website themes">
    <div class="theme-title"><strong data-site-name aria-live="polite"></strong><span data-site-index></span></div>
    <div class="site-dock"></div>
    <div class="site-cycle"><button type="button" title="Previous theme" data-step-site="-1">${icon('prev')}</button><button type="button" title="Next theme" data-step-site="1">${icon('next')}</button></div>
  </section>`
}

// All bot and owner text comes pre-escaped from the HTTP handler.
function portal({botname, ownerNameDisp, ownerNum, upMin, c, mainConnected, totalUsed, totalCap, topHtml, hasChannelGate, sample}) {
  const preview = Boolean(sample)
  return `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${preview?'':'<link rel="manifest" href="/astra.webmanifest"><meta name="theme-color" content="#101c33"><script>if("serviceWorker" in navigator) navigator.serviceWorker.register("/astra-sw.js").catch(()=>{})</script>'}
<title>${botname} — Pairing portal</title>${website.head}<style>${css}</style></head>
<body class="portal${preview?' preview-site':''}">
<header class="mast"><nav class="bound">
  <a href="/" class="wordmark">${brand}<span id="portalTitle">${botname}</span></a>
  <div class="navlinks">
    <a href="/status">${icon('pulse')}Status</a>
    <a href="/admin">${icon('admin')}Admin</a>
    <button type="button" id="themeBtn">Themes</button>
  </div>
</nav></header>
<main class="bound pair-layout">
  <section class="intro">
    <div class="vista">${website.art}</div>
    <div class="lead">
      <span class="presence${mainConnected?'':' waiting'}"><i></i>${mainConnected?'Bot online':'Bot offline'}</span>
      <h1>Connect your<br><em>WhatsApp.</em></h1>
      <p>Link your device with a pairing code or scan a QR code to get started.</p>
    </div>
    <div class="metrics">
      <div>${icon('clock')}<span>Uptime</span><b id="uptimeLive">${Math.floor(upMin/60)}h ${upMin%60}m</b></div>
      <div>${icon('activity')}<span>Slots used</span><b id="totSlots">${totalUsed}/${totalCap}</b></div>
    </div>
    <small id="countsLive"></small>
  </section>
  <section class="pair-card" aria-labelledby="pair-title">
    <div class="pair-heading"><h2 id="pair-title">Pair a device</h2><span>${icon('link')}</span></div>
    <div class="tabs" role="group" aria-label="Pairing method">
      <button class="tab active" id="t-code" aria-pressed="true" onclick="setMode('code')">${icon('phone')}Pairing code</button>
      <button class="tab" id="t-qr" aria-pressed="false" onclick="setMode('qr')">${icon('qr')}QR code</button>
    </div>
    <div id="srvHeading" class="field-title">Select server</div>
    <div class="srv-grid" id="srvGrid" role="group" aria-labelledby="srvHeading"></div>
    <label id="phLbl" for="ph">WhatsApp number</label>
    <div class="input-line">${icon('phone')}<input id="ph" placeholder="+92 300 1234567" inputmode="tel" ${preview?'readonly autocomplete="off"':'autocomplete="tel"'}></div>
    <label for="rf">Referral code <span>Optional</span></label>
    <div class="input-line">${icon('gift')}<input id="rf" placeholder="Enter referral code" ${preview?'readonly':''}></div>
    <button class="btn" id="go" onclick="pair()">Generate pairing code</button>
    <div class="out" id="out" role="status">
      <progress aria-label="Pairing progress" id="pairStep" hidden max="4" style="width:100%;accent-color:var(--tone)"></progress><div id="olbl"></div>
      <b id="code" style="cursor:pointer" onclick="copyCodeText(this)" title="Tap to copy"></b>
      <img id="qrimg" alt="QR code">
      <div class="sub" id="msg"></div>
      ${preview?'':'<a id="vbtn" href="/s'+ownerNum+'" target="_blank" rel="noopener" style="display:none">Verify on WhatsApp</a>'}
    </div>
  </section>
</main>
${dock()}
<footer class="foot"><div class="bound">
  <span>${preview?'Local preview · Sample data':'<b id="footBotName">'+botname+'</b> · <a id="footOwnerLink" href="https://wa.me/'+ownerNum+'" target="_blank" rel="noopener">'+ownerNameDisp+' (+'+ownerNum+')</a>'}</span>
  <button onclick="document.getElementById('referrals').showModal()">${icon('gift')}Top referrers</button>
  ${preview?'':'<button onclick="toggleAdminGate()">'+icon('settings')+'Owner tools</button>'}
</div></footer>
<dialog id="referrals" aria-labelledby="ref-title">
  <div class="site-caption"><h2 id="ref-title">Top referrers</h2><button aria-label="Close" onclick="this.closest('dialog').close()">×</button></div>
  <p>${c.minRefs} valid referrals unlock Premium.</p>${topHtml}
</dialog>
${preview?'':ownerPanel(ownerNum, mainConnected)}
<script>
${client(ownerNum, hasChannelGate, sample)}
</script></body></html>`
}
module.exports = portal

function ownerPanel(ownerNum,mainConnected) {
  return `<!-- PASSWORD-LOCKED OWNER CONTROL PANEL -->
          <dialog class="panel" id="adminGate" aria-label="Owner control panel">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <div style="font-size:13px;font-weight:800;color:#1a6fe8;">👑 Owner Control Panel</div>
              <button onclick="toggleAdminGate()" style="background:none;border:none;color:#4a6fa5;font-size:15px;cursor:pointer;">✕</button>
            </div>
            <div id="passBox">
              <label>Owner Menu Password</label>
              <input type="password" id="adminPass" placeholder="Password likhein..." onkeydown="if(event.key==='Enter')unlockAdmin()">
              <button class="btn btn-gold" onclick="unlockAdmin()">🔓 Unlock Owner Menu</button>
              <div class="sub" id="authErr" style="color:#dc2626;"></div>
            </div>
            <div id="adminForm" style="display:none;">
              <!-- Main Bot Owner Login -->
              <div style="padding:10px;border-radius:12px;background:rgba(26,111,232,0.07);border:1px solid rgba(26,111,232,0.3);margin-bottom:10px;">
                <div style="font-size:12px;font-weight:800;color:#1a6fe8;">🤖 Main Bot Session (Owner: +${ownerNum})</div>
                <div class="sub" id="mainStat" style="text-align:left;margin:4px 0 8px;">Status: ${mainConnected ? '🟢 Connected' : '🟡 Not paired'}</div>
                <div class="flex-row">
                  <button class="btn-sm" style="flex:1;" onclick="pairMain('code')">🔐 Pair Main Code</button>
                  <button class="btn-sm" style="background:#0a4db8;flex:1;" onclick="pairMain('qr')">📱 Main QR</button>
                </div>
                <div class="adm-out" id="mainOut">
                  <b id="mainCode" style="cursor:pointer;" onclick="copyCodeText(this)" title="Tap to copy"></b>
                  <img id="mainQr" alt="Main QR">
                  <div class="sub" id="mainMsg"></div>
                </div>
              </div>

              <!-- Dynamic Server Manager (Synced with Telegram Bot, 0-50 Slots) -->
              <div class="divider">
                <div style="font-size:12px;font-weight:800;color:#1a6fe8;">🖥 Manage Servers (Min 0 – Max 50 Slots)</div>
                <div class="flex-row" style="margin-top:6px;">
                  <input id="nsName" placeholder="Server Name (e.g. VIP Node)" style="flex:2;">
                  <input id="nsSlots" type="number" min="0" max="50" value="50" placeholder="0-50" style="flex:1;">
                </div>
                <div class="flex-row" style="margin-top:6px;">
                  <input id="nsRegion" placeholder="Region (Global)" value="Global" style="flex:2;">
                  <button class="btn-sm" onclick="srvCreate()">➕ Add Server</button>
                </div>
                <div id="admSrvList" style="margin-top:8px;"></div>
                <div class="sub" id="srvMsg"></div>
              </div>

              <div class="divider">
                <img id="curBanner" class="preview" src="/api/banner" alt="Bot Banner">
                <label>🖼️ Upload Bot Menu Banner (JPG/PNG)</label>
                <input type="file" id="fBanner" accept="image/*">
                <label>👤 Upload Bot Profile DP (Optional)</label>
                <input type="file" id="fDp" accept="image/*">
                <label>🤖 Bot Name</label>
                <input id="sBotName" placeholder="Abdul MD">
                <label>👑 Owner Name</label>
                <input id="sOwnerName" placeholder="Abdul MD">
                <label>📞 Owner Number (WhatsApp Contact & Verify)</label>
                <input id="sOwnerNumber" placeholder="923XXXXXXXXX">
                <label>📝 Bot Description</label>
                <textarea id="sDesc" placeholder="Bot ki description likhein..."></textarea>
                <label>💬 Bot WhatsApp Bio / About</label>
                <input id="sBio" placeholder="Bot bio / status...">
                <label>🔖 Menu Footer</label>
                <input id="sFooter" placeholder="© Abdul MD">
                <label>📢 Menu Promo Line</label>
                <input id="sPromo" placeholder="Promo text...">
                <label>Upload Menu Song (MP3, max 8 MB)</label><input type="file" id="sSong" accept=".mp3,audio/mpeg">
                <label>🎵 Menu Music URL (Direct MP3)</label>
                <input id="sMusic" placeholder="https://qu.ax/xxxxxx.mp3">
                <label class="row-chk"><input type="checkbox" id="sAudioOn"> 🎵 Menu ke sath MP3 Song bhejein</label>
                <button class="btn btn-gold" id="saveBtn" onclick="saveSettings()">💾 Save & Apply Bot Settings</button>
                <div class="sub" id="saveMsg"></div>
              </div>

              <div class="divider">
                <div style="font-size:12px;font-weight:800;color:#1a6fe8;">📢 ForceJoin Channels & Groups</div>
                <label class="row-chk"><input type="checkbox" id="fjEnChk" onchange="fjAction('toggle', this.checked)"> Enable ForceJoin Gate & Auto-Follow</label>
                <label>Channel Link ya @newsletter JID Add Karein</label>
                <div class="flex-row">
                  <input id="fjChIn" placeholder="https://whatsapp.com/channel/...">
                  <button class="btn-sm" onclick="fjAction('add_channel', document.getElementById('fjChIn').value)">+ Add</button>
                </div>
                <div id="fjChList"></div>

                <label>Group Invite Link Add Karein</label>
                <div class="flex-row">
                  <input id="fjGcIn" placeholder="https://chat.whatsapp.com/...">
                  <button class="btn-sm" onclick="fjAction('add_group', document.getElementById('fjGcIn').value)">+ Add</button>
                </div>
                <div id="fjGcList"></div>
                <div class="sub" id="fjMsg"></div>
              </div>
            </div>
          </dialog>`
}

// The preview reuses the mode selector and server renderer with fixed, local fixture data.
// The pairing and owner API clients are only emitted on the production route.
function client(ownerNum,hasChannelGate,sample) {
  const shared = `    function setMode(m){
      mode=m;
      document.getElementById('t-code').className='tab'+(m==='code'?' active':'');
      document.getElementById('t-qr').className='tab'+(m==='qr'?' active':'');
      document.getElementById('t-code').setAttribute('aria-pressed',m==='code');
      document.getElementById('t-qr').setAttribute('aria-pressed',m==='qr');
      document.getElementById('phLbl').textContent='WhatsApp number'+(m==='qr'?' (optional)':'');
      document.getElementById('ph').placeholder=m==='qr'?'Leave blank to scan':'+92 300 1234567';
      updatePairBtn();
    }
    let mode='code', pollTimer=null, savedPass='', selectedServer=0, cachedServers=[];
    const hasChannelGate = ${hasChannelGate ? 'true' : 'false'};

    function escH(s){ return String(s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

    async function loadServers(){
      try{
        const d=${sample?JSON.stringify(sample):"await (await fetch('/api/servers')).json()"};
        if(!d.ok) return;
        if(Number.isFinite(d.uptime)){
          document.getElementById('uptimeLive').textContent=Math.floor(d.uptime/3600)+'h '+Math.floor(d.uptime/60)%60+'m';
          document.getElementById('countsLive').textContent=d.active+' online · '+d.totalServers+' servers · '+d.commands+' commands';
        }
        cachedServers = d.servers || [];
        const tot=document.getElementById('totSlots');
        if(tot) tot.textContent=d.totalUsed+'/'+d.totalCapacity;
        const cur=cachedServers.find(s=>s.id===selectedServer);
        if(!cur || cur.full || !cur.enabled || cur.max===0 || !cur.healthy){
          const open=cachedServers.find(s=>s.enabled && s.max>0 && !s.full && s.healthy) || cachedServers.find(s=>s.enabled && s.max>0 && !s.full);
          selectedServer = open ? open.id : (cachedServers[0]?.id || 0);
        }

        const g=document.getElementById('srvGrid');
        if(!cachedServers.length){
          g.innerHTML='<div style="grid-column:1/-1;text-align:center;color:#dc2626;padding:12px;">Abhi koi server mojood nahi hai. Owner Telegram se server banayein.</div>';
        } else {
          g.innerHTML=cachedServers.map(s=>{
            const act=s.id===selectedServer;
            const pct = s.max > 0 ? Math.min(100, Math.round((s.used / s.max) * 100)) : 100;
            const isMaint = !s.enabled;
            const isLocked = s.max === 0;
            const isFull = s.full || isMaint || isLocked;
            const state = isMaint ? 'Maintenance' : isLocked ? 'Locked' : s.full ? 'Full' : !s.healthy ? 'Busy' : (pct >= 80 ? 'High' : 'Open');
            return '<button type="button" class="srv-btn'+(act?' active':'')+(isFull?' full':'')+'" aria-pressed="'+act+'" onclick="pickServer('+s.id+')">'+
              '<span class="srv-top"><b>'+escH(s.name)+'</b><i></i></span>'+
              '<span class="srv-sub"><span>'+escH(s.region||'Global')+'</span><span>'+s.used+'/'+s.max+'</span></span>'+
              '<span class="bar"><i style="width:'+pct+'%"></i></span>'+
              (state==='Open'?'':'<small>'+state+'</small>')+'</button>';
          }).join('');
        }
        if(savedPass) renderAdminServers(cachedServers);
        updatePairBtn();
      }catch{}
    }

    function pickServer(id){ selectedServer=id; loadServers(); }
    function updatePairBtn(){
      const b=document.getElementById('go');
      if(!b.disabled) b.textContent=mode==='code'?'Generate pairing code':'Generate QR code';
    }
    loadServers();
`
  if (sample) return shared + `
    function pair(){
      document.getElementById('out').style.display='block';
      document.getElementById('msg').textContent='Local preview only. Pairing is available on your running bot.';
    }
  `
  return shared + `
    setInterval(()=>{if(!document.hidden)loadServers()}, 15000);

    // ======== 4. Owner Web Server Manager (Synced Live with Telegram) ========
    function renderAdminServers(list){
      const el=document.getElementById('admSrvList');
      if(!el) return;
      el.innerHTML=(list||[]).length
        ? list.map(s=>'<div class="fj-item"><span><b>#'+s.id+' '+escH(s.name)+'</b> ('+escH(s.region||'Global')+') — '+s.used+'/'+s.max+(s.enabled?'':' [MAINT]')+'</span>'+
            '<div style="display:flex;gap:4px;">'+
            '<button class="fj-edit" onclick="srvQuickEdit('+s.id+','+s.max+')">Slots</button>'+
            '<button class="fj-edit" onclick="srvToggle('+s.id+','+(!s.enabled)+')">'+(s.enabled?'Off':'On')+'</button>'+
            '<button class="fj-del" onclick="srvDelete('+s.id+')">Del</button>'+
            '</div></div>').join('')
        : '<div class="sub">Koi server nahi hai.</div>';
    }
    async function srvApi(payload){
      const m=document.getElementById('srvMsg');
      m.textContent='⏳ Syncing...';
      try{
        const r=await fetch('/api/admin/servers',{
          method:'POST',
          headers:{'Content-Type':'application/json','X-Admin-Pass':savedPass},
          body:JSON.stringify({ password:savedPass, ...payload })
        });
        const d=await r.json();
        m.style.color=d.ok?'#16a34a':'#dc2626';
        m.textContent=d.ok?'✅ Server updated & synced with Telegram!':('❌ '+(d.error||'Failed'));
        if(d.servers){ cachedServers=d.servers; renderAdminServers(d.servers); loadServers(); }
      }catch(e){ m.style.color='#dc2626'; m.textContent='❌ '+e.message; }
    }
    function srvCreate(){
      const name=document.getElementById('nsName').value.trim();
      const maxSlots=parseInt(document.getElementById('nsSlots').value,10);
      const region=document.getElementById('nsRegion').value.trim()||'Global';
      if(!name) return alert('Server name likhein');
      if(isNaN(maxSlots) || maxSlots<0 || maxSlots>50) return alert('Slots 0 se 50 ke darmiyan hon ge');
      srvApi({ action:'create', name, maxSlots, region });
      document.getElementById('nsName').value='';
    }
    function srvQuickEdit(id, curMax){
      const val=prompt('Server #'+id+' ke naye slots likhein (0 se 50):', String(curMax));
      if(val===null) return;
      const n=parseInt(val,10);
      if(isNaN(n) || n<0 || n>50) return alert('Sirf 0 se 50 tak number dein.');
      srvApi({ action:'edit', id, maxSlots:n });
    }
    function srvToggle(id, enabled){ srvApi({ action:'edit', id, enabled }); }
    function srvDelete(id){
      if(!confirm('Server #'+id+' delete karein? Active sessions disconnect ho jayein ge.')) return;
      srvApi({ action:'delete', id });
    }

    function toggleAdminGate(){
      const p=document.getElementById('adminGate');
      if(p.open) p.close(); else p.showModal();
    }
    function renderFjLists(channels, groups){
      const chEl=document.getElementById('fjChList');
      const gcEl=document.getElementById('fjGcList');
      chEl.innerHTML=(channels||[]).length
        ? channels.map((u,i)=>'<div class="fj-item"><span>'+(i+1)+'. '+escH(u)+'</span><button class="fj-del" onclick="fjAction(\\'del_channel\\','+(i+1)+')">Del</button></div>').join('')
        : '<div class="sub" style="margin:4px 0;">Koi channel add nahi hai</div>';
      gcEl.innerHTML=(groups||[]).length
        ? groups.map((u,i)=>'<div class="fj-item"><span>'+(i+1)+'. '+escH(u)+'</span><button class="fj-del" onclick="fjAction(\\'del_group\\','+(i+1)+')">Del</button></div>').join('')
        : '<div class="sub" style="margin:4px 0;">Koi group add nahi hai</div>';
    }
    async function fjAction(action, val){
      const m=document.getElementById('fjMsg'); m.textContent='⏳ Updating...';
      try{
        const body={ password:savedPass, action };
        if(action==='toggle') body.enabled=!!val;
        else if(action.startsWith('add_')) body.url=val;
        else body.index=val;
        const r=await fetch('/api/admin/forcejoin',{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Pass':savedPass},body:JSON.stringify(body)});
        const d=await r.json();
        m.style.color=d.ok?'#16a34a':'#dc2626';
        m.textContent=d.ok?'✅ Updated!':('❌ '+(d.error||'Failed'));
        if(d.channels) renderFjLists(d.channels, d.groups);
        if(d.ok && action==='add_channel') document.getElementById('fjChIn').value='';
        if(d.ok && action==='add_group') document.getElementById('fjGcIn').value='';
      }catch(e){ m.style.color='#dc2626'; m.textContent='❌ '+e.message; }
    }
    async function unlockAdmin(){
      const pass=document.getElementById('adminPass').value.trim();
      const err=document.getElementById('authErr'); err.textContent='';
      try{
        const r=await fetch('/api/admin/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:pass})});
        const d=await r.json();
        if(!d.ok){ err.textContent=d.error||'Ghalat password!'; return; }
        savedPass=pass;
        document.getElementById('passBox').style.display='none';
        document.getElementById('adminForm').style.display='block';
        const s=d.settings||{};
        document.getElementById('sBotName').value=s.botname||'';
        document.getElementById('sOwnerName').value=s.ownername||'';
        if(document.getElementById('sOwnerNumber')) document.getElementById('sOwnerNumber').value=s.ownernumber||'';
        document.getElementById('sDesc').value=s.botdesc||'';
        document.getElementById('sBio').value=s.bio||'';
        document.getElementById('sFooter').value=s.footer||'';
        document.getElementById('sPromo').value=s.menuPromo||'';
        document.getElementById('sMusic').value=s.menuAudio||'';
        document.getElementById('sAudioOn').checked=!!s.menuWithAudio;
        document.getElementById('fjEnChk').checked=!!s.forceJoinEnabled;
        renderFjLists(s.channels, s.groups);
        renderAdminServers(d.servers || cachedServers);
      }catch(e){ err.textContent='Error: '+e.message; }
    }
    let mainPollTimer=null;
    function copyCodeText(el){
      const txt=(el.textContent||'').replace(/[^A-Za-z0-9]/g,'');
      if(txt.length===8 && navigator.clipboard){
        navigator.clipboard.writeText(txt).then(()=>{
          const prev=el.textContent; el.textContent='✅ COPIED!';
          setTimeout(()=>{ el.textContent=prev; }, 1200);
        }).catch(()=>{});
      }
    }
    async function pollMainStatus(m){
      clearTimeout(mainPollTimer);
      try{
        const r=await fetch('/api/status?target=main',{headers:{'X-Admin-Pass':savedPass}});
        const s=await r.json();
        const cd=document.getElementById('mainCode'), qr=document.getElementById('mainQr'), msg=document.getElementById('mainMsg'), ms=document.getElementById('mainStat');
        if(s.status==='connected'){
          qr.style.display='none'; cd.textContent='✅ CONNECTED!';
          msg.textContent='Mubarak ho! Main Bot (+'+(s.phone||'${ownerNum}')+') kamyabi se connect ho gaya hai!';
          if(ms) ms.textContent='Status: 🟢 Connected';
          return;
        }
        if(s.status==='logging_in'){
          msg.textContent='🔄 Logging in... 5-10 second intezar karein!';
        } else if(m==='qr' && s.qrDataUrl){
          qr.src=s.qrDataUrl; qr.style.display='block';
        } else if(s.status==='failed' || s.status==='logged_out'){
          qr.style.display='none'; cd.textContent='❌';
          msg.textContent=s.lastError||'Pairing expire/close ho gayi. Dobara try karein.';
          return;
        }
        mainPollTimer=setTimeout(()=>pollMainStatus(m), 2500);
      }catch{ mainPollTimer=setTimeout(()=>pollMainStatus(m), 3500); }
    }
    async function pairMain(m){
      clearTimeout(mainPollTimer);
      const out=document.getElementById('mainOut'), cd=document.getElementById('mainCode'), qr=document.getElementById('mainQr'), msg=document.getElementById('mainMsg');
      out.style.display='block'; cd.textContent='⏳'; qr.style.display='none'; msg.textContent='Main Bot session start ho raha hai...';
      try{
        const r=await fetch('/api/admin/main/pair',{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Pass':savedPass},body:JSON.stringify({password:savedPass,mode:m})});
        const d=await r.json();
        if(d.ok){
          if(d.alreadyLinked){ cd.textContent='✅ CONNECTED'; msg.textContent='Main Bot pehle se connected hai!'; }
          else if(d.mode==='qr' && d.qrDataUrl){ cd.textContent=''; qr.src=d.qrDataUrl; qr.style.display='block'; msg.textContent='Owner WhatsApp (+${ownerNum}) se QR scan karein!'; pollMainStatus('qr'); }
          else if(d.pairingCode){ cd.textContent=d.pairingCode.replace(/(.{4})(.{4})/,'$1-$2'); msg.textContent='Code tap kar ke copy karein -> WhatsApp -> Linked Devices -> Link with phone number!'; pollMainStatus('code'); }
        } else { cd.textContent='❌'; msg.textContent=d.error||'Failed'; }
      }catch(e){ cd.textContent='❌'; msg.textContent=e.message; }
    }
    function fileToB64(input){
      return new Promise((res)=>{
        const f=input.files&&input.files[0]; if(!f) return res('');
        const fr=new FileReader(); fr.onload=()=>res(fr.result||''); fr.onerror=()=>res(''); fr.readAsDataURL(f);
      });
    }
    async function saveSettings(){
      const btn=document.getElementById('saveBtn'), msg=document.getElementById('saveMsg');
      const song=document.getElementById('sSong');
      if(song.files[0] && song.files[0].size>8388608){msg.textContent='Max 8 MB MP3';return}
      const songBase64=await fileToB64(song);
      if(song.files[0]&&!songBase64){msg.textContent='MP3 read failed';return}
      btn.disabled=true; btn.textContent='⏳ Saving...'; msg.textContent='';
      const bannerBase64=await fileToB64(document.getElementById('fBanner'));
      const dpBase64=await fileToB64(document.getElementById('fDp'));
      const payload={
        password:savedPass,
        botname:document.getElementById('sBotName').value,
        ownername:document.getElementById('sOwnerName').value,
        ownernumber:(document.getElementById('sOwnerNumber')?document.getElementById('sOwnerNumber').value:''),
        botdesc:document.getElementById('sDesc').value,
        bio:document.getElementById('sBio').value,
        footer:document.getElementById('sFooter').value,
        menuPromo:document.getElementById('sPromo').value,
        menuAudio:document.getElementById('sMusic').value,
        menuWithAudio:document.getElementById('sAudioOn').checked,
        songBase64, bannerBase64, dpBase64
      };
      try{
        const r=await fetch('/api/admin/save',{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Pass':savedPass},body:JSON.stringify(payload)});
        const d=await r.json();
        msg.style.color=d.ok?'#16a34a':'#dc2626';
        msg.textContent=d.ok?('✅ '+d.message):('❌ '+(d.error||'Save failed'));
        if(d.ok && songBase64){song.value='';document.getElementById('sMusic').value='uploaded:menu.mp3';document.getElementById('sAudioOn').checked=true;}
        if(d.ok && bannerBase64){ document.getElementById('curBanner').src='/api/banner?t='+Date.now();
        syncLiveBranding(); document.getElementById('fBanner').value=''; }
        if(d.ok && dpBase64) document.getElementById('fDp').value='';
      }catch(e){ msg.style.color='#dc2626'; msg.textContent='❌ '+e.message; }
      btn.disabled=false; btn.textContent='💾 Save & Apply Bot Settings';
    }
    async function pollStatus(target, phone){
      clearTimeout(pollTimer);
      try{
        const r=await fetch('/api/status?target='+encodeURIComponent(target)+'&phone='+encodeURIComponent(phone));
        const s=await r.json();
        const step=document.getElementById('pairStep');
        step.hidden=['idle','failed','logged_out'].includes(s.status);
        step.value=s.status==='connected'?(s.verified===false?3:4):s.status==='logging_in'?2:1;
        const m=document.getElementById('msg'), q=document.getElementById('qrimg'), c=document.getElementById('code'), vb=document.getElementById('vbtn');
        if(s.status==='connected'){
          q.style.display='none';
          const srvLbl = s.serverName || ('Server '+(s.serverId||selectedServer));
          if(s.verified===false){
            c.textContent='🔐 VERIFY NUMBER'; c.style.display='block';
            m.textContent='Bot '+srvLbl+' par connect ho gaya hai! Use karne se pehle neeche button par click kar ke VERIFY message bhejein.';
            if(vb){ vb.href=s.verifyUrl||('/s${ownerNum}/'+encodeURIComponent(s.phone||phone||'')); vb.style.display='block'; }
            loadServers();
            pollTimer=setTimeout(()=>pollStatus(target, s.phone||phone),3000);
            return;
          }
          c.textContent='✅ CONNECTED & VERIFIED!'; c.style.display='block';
          if(vb) vb.style.display='none';
          m.textContent='Mubarak ho! Full Bot '+srvLbl+' par active ho gaya hai — WhatsApp par .menu bhej kar test karein!';
          loadServers();
          return;
        }
        if(s.status==='logging_in'){
          q.style.display='none';
          m.textContent='🔄 Logging in... 5-10 second intezar karein, auto-connect ho raha hai!';
        } else if(s.status==='waiting_qr' && s.qrDataUrl){
          q.src=s.qrDataUrl; q.style.display='block';
        } else if(s.status==='failed' || s.status==='logged_out'){
          q.style.display='none'; c.textContent='❌'; c.style.display='block';
          m.textContent=s.lastError||'Pairing expire ya close ho gayi. Dobara try karein.';
          return;
        }
        if(s.status!=='idle') pollTimer=setTimeout(()=>pollStatus(target, s.pollKey || phone),2500);
      }catch{ pollTimer=setTimeout(()=>pollStatus(target, phone),3500); }
    }
    function normPhone(raw){
      var d=String(raw||'').replace(/\\D/g,'');
      if(d.indexOf('00')===0) d=d.slice(2);
      if(/^03\\d{9}$/.test(d)) d='92'+d.slice(1);
      return d;
    }
    function friendlyErr(d){
      var t=String((d&&d.error)||'');
      if(/sharp|libvips|ERR_DLOPEN/i.test(t)) return 'Server ka image engine abhi tayyar ho raha hai. 30 second baad dobara try karein. (Agar masla rahe to owner ko batayein.)';
      if(t.length>260) t=t.slice(0,260)+'...';
      return t||'Masla aa gaya, dobara try karein.';
    }
    async function pair(){
      clearTimeout(pollTimer);
      const b=document.getElementById('go'), o=document.getElementById('out'), c=document.getElementById('code'), q=document.getElementById('qrimg'), m=document.getElementById('msg'), l=document.getElementById('olbl');
      const rawPhone=document.getElementById('ph').value;
      const cleanPhone=normPhone(rawPhone);

      if(mode==='code' && (cleanPhone.length<10 || cleanPhone.length>15)){
        o.style.display='block'; l.textContent='INVALID NUMBER'; c.textContent='❌'; c.style.display='block'; q.style.display='none';
        m.textContent='Sahi WhatsApp number daalein (10-15 digits, country code ke sath).';
        return;
      }

      b.disabled=true; b.textContent=mode==='code'?'⏳ Pairing code ban raha hai...':'⏳ QR code ban raha hai...';
      try{
        const r=await fetch('/api/pair',{
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify({
            mode,
            phone: cleanPhone || rawPhone,
            serverId: selectedServer,
            refCode: document.getElementById('rf').value
          })
        });
        let d; try{ d=await r.json(); }catch(_e){ d={ok:false,code:'BAD_RESPONSE',error:'Server ne ghalat jawab diya (HTTP '+r.status+'). Thori dair baad dobara try karein.'}; }
        const vb=document.getElementById('vbtn'); if(vb) vb.style.display='none'; o.style.display='block'; c.style.display='none'; q.style.display='none';
        if(d.ok){
          const assigned = d.serverName || ('Server ' + (d.assignedServerId || d.serverId || selectedServer));
          const reassignNote = d.reassigned ? (' (Auto-assigned to '+assigned+')') : '';
          if(d.alreadyLinked){
            l.textContent=assigned.toUpperCase();
            if(d.verified===false){
              c.textContent='🔐 VERIFY NUMBER'; c.style.display='block';
              m.textContent='Bot connected hai! Use karne se pehle neeche button par click kar ke VERIFY message bhejein.';
              if(vb){ vb.href=d.verifyUrl||('/s${ownerNum}/'+encodeURIComponent(d.phone||cleanPhone||'')); vb.style.display='block'; }
              pollStatus('sub', d.pollKey || d.phone || cleanPhone);
            } else {
              c.textContent='✅ CONNECTED & VERIFIED!'; c.style.display='block';
              m.textContent='Bot pehle se connected aur verified hai — .menu bhej kar test karein!';
            }
          } else if(d.mode==='qr' && d.qrDataUrl){
            l.textContent='SCAN QR CODE — '+assigned.toUpperCase()+reassignNote; q.src=d.qrDataUrl; q.style.display='block';
            m.textContent='WhatsApp -> Linked Devices -> Link a Device se scan karein!';
            pollStatus('sub', d.pollKey || d.phone || cleanPhone);
          } else if(d.pairingCode){
            l.textContent='PAIRING CODE — '+assigned.toUpperCase()+reassignNote+' (TAP TO COPY)';
            c.textContent=d.pairingCode.replace(/(.{4})(.{4})/,'$1-$2'); c.style.display='block';
            m.textContent = '🔑 Code ready hai! WhatsApp -> Linked Devices -> Link with phone number mein enter karein.';
            pollStatus('sub', d.pollKey || d.phone || cleanPhone);
          }
          loadServers();
        } else {
          l.textContent='ERROR ('+(d.code||'FAILED')+')'; c.textContent='❌'; c.style.display='block';
          m.textContent=friendlyErr(d);
        }
      }catch(e){
        o.style.display='block'; l.textContent='NETWORK ERROR'; c.textContent='❌'; c.style.display='block';
        m.textContent='Server se rabta nahi ho saka: '+e.message;
      }
      b.disabled=false; updatePairBtn();
    }
    
    let brandingPending = false, lastBranding = ''
    async function syncLiveBranding(){
      if(document.hidden || brandingPending) return
      brandingPending = true
      try{
        const r = await fetch('/api/branding', { cache:'no-store' });
        const b = await r.json();
        if(!b || !b.ok) return;
        const signature = JSON.stringify([b.botname,b.ownername,b.ownernumber])
        if(signature===lastBranding)return
        lastBranding=signature
        const bn = b.botname || 'Abdul MD';
        const on = b.ownername || 'Abdul MD';
        const num = b.ownernumber || '';
        document.title = bn + ' — Pairing Portal';
        const pt = document.getElementById('portalTitle'); if(pt) pt.textContent = bn;
        const fb = document.getElementById('footBotName'); if(fb) fb.textContent = bn;
        const fl = document.getElementById('footOwnerLink');
        if(fl && num){ fl.href = 'https://wa.me/' + num; fl.textContent = on + ' (+' + num + ')'; }
      }catch{}finally{ brandingPending=false }
    }
    setInterval(syncLiveBranding, 20000);

  `
}
