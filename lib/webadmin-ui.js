// cr: Abdul MD
'use strict'
const website = require('../apihub/website')
const CSS = `<style>.subbox{
  background:var(--card-solid);border:1px solid var(--b);border-radius:13px;
  padding:13px 15px;margin:10px 0;
}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.sp{flex:1;min-width:140px}
.m{color:var(--m);font-size:12.5px}
.warn-ban{
  background:rgba(245,158,11,0.13);border:1px solid rgba(245,158,11,0.55);
  color:var(--w);border-radius:14px;padding:12px 15px;margin:12px 0;font-size:13.5px;
}
button,input,select,textarea{
  font:inherit;border-radius:11px;border:1px solid var(--b);
  background:var(--in);color:var(--t);padding:9px 13px;
}
input,select,textarea{max-width:100%}
input[type="checkbox"],input[type="radio"]{accent-color:var(--a)}
input:focus,select:focus,textarea:focus{border-color:var(--cyan);outline:none;}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,a:focus-visible{
  outline:2px solid var(--cyan);outline-offset:2px;
}
textarea{width:100%;min-height:86px;resize:vertical}.badge{
  display:inline-block;padding:2px 7px;border-radius:999px;font-size:10.5px;
  font-weight:800;background:var(--fill);color:#FFFFFF;margin-left:3px;
}
.pill{
  display:inline-block;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:700;
  background:var(--soft);color:var(--a);border:1px solid rgba(16,185,129,0.45);
  text-decoration:none;
}
.pill.ok{background:rgba(16,185,129,0.14);color:var(--ok);border-color:var(--ok);}
.pill.bad{background:rgba(244,63,94,0.14);color:var(--bad);border-color:var(--bad);}
.pill.w{background:rgba(245,158,11,0.14);color:var(--w);border-color:var(--w);}
.dot{width:9px;height:9px;border-radius:50%;display:inline-block;background:var(--bad);margin-right:7px;position:relative;vertical-align:middle;}
.dot.ok{background:var(--ok);color:var(--ok);}
.dot.w{background:var(--w);color:var(--w);}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px;margin:12px 0;}
.k{
  background:var(--card-solid);border:1px solid var(--b);border-radius:14px;padding:15px 16px;
  position:relative;overflow:hidden;
}
.k:hover{border-color:var(--cyan);}
.k b{display:block;font-size:19px;margin-top:5px;color:var(--t);font-weight:800;word-break:break-word;}
.tbl-wrap{overflow-x:auto;}
table{width:100%;border-collapse:collapse}
th,td{padding:10px 8px;border-bottom:1px solid var(--b);text-align:left;vertical-align:middle;word-break:break-word;font-size:13.5px}
th{color:var(--m);font-size:11.5px;font-weight:700;letter-spacing:.5px;}
tr:hover td{background:var(--tbl-hover);}
pre{
  white-space:pre-wrap;word-break:break-word;font-size:12.5px;
  background:var(--pre-bg);border:1px solid var(--b);color:var(--t);
  padding:13px;border-radius:13px;max-height:380px;overflow:auto;margin:8px 0;
}
.bar{display:flex;align-items:flex-end;gap:4px;height:62px;padding-top:8px}
.bar i{flex:1;background:var(--fill);border-radius:5px 5px 2px 2px;min-height:4px;}
.msg{padding:10px 14px;border-radius:11px;font-size:13.5px;margin-top:10px;display:none;}
.msg.ok{display:block;background:rgba(16,185,129,0.14);border:1px solid var(--ok);color:var(--ok);}
.msg.err{display:block;background:rgba(244,63,94,0.14);border:1px solid var(--bad);color:var(--bad);}
.qr{max-width:220px;border-radius:14px;background:#FFFFFF;padding:10px;margin-top:10px;border:2px solid var(--cyan);}
.codebig{
  font-size:30px;font-weight:900;letter-spacing:5px;margin:8px 0;cursor:pointer;
  color:var(--tone);
}
.modal-bg{
  position:fixed;inset:0;background:rgba(2,6,18,0.78);
  display:none;align-items:center;justify-content:center;padding:16px;z-index:99;
}
.modal{
  background:var(--card-solid);border:1px solid rgba(56,189,248,0.35);border-radius:18px;
  padding:24px;width:100%;max-width:430px;
  
}
.stat-chip{
  display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;
  font-size:12px;font-weight:700;background:var(--soft);color:var(--a);
  border:1px solid rgba(16,185,129,0.42);
}
.inbox-grid{display:grid;grid-template-columns:280px 1fr;gap:12px;align-items:stretch}
.inbox-list{max-height:430px;overflow-y:auto;display:flex;flex-direction:column;gap:6px}
.inbox-item{
  padding:10px 12px;border-radius:11px;border:1px solid var(--b);background:var(--in);
  cursor:pointer;text-align:left;width:100%;
  color:var(--t);font-weight:500;
}
.inbox-item:hover,.inbox-item.on{border-color:var(--cyan);background:rgba(56,189,248,0.12);}
.inbox-chat{display:flex;flex-direction:column;min-height:430px;max-height:480px}
.inbox-msgs{
  flex:1;overflow-y:auto;padding:12px;border-radius:13px;background:var(--pre-bg);
  border:1px solid var(--b);display:flex;flex-direction:column;gap:8px;margin-bottom:10px;
}
.bubble{max-width:82%;padding:9px 13px;border-radius:14px;font-size:13.5px;line-height:1.45;word-break:break-word}
.bubble.in{align-self:flex-start;background:var(--card-solid);border:1px solid var(--b);color:var(--t)}
.bubble.out{align-self:flex-end;background:var(--fill);color:#FFFFFF;}
.bubble .bm{font-size:11px;opacity:.82;margin-bottom:3px;display:block}
@media(max-width:760px){.inbox-grid{grid-template-columns:1fr}.inbox-list{max-height:220px}}



.cmdp-bg{position:fixed;inset:0;background:rgba(2,6,18,0.74);display:none;align-items:flex-start;justify-content:center;padding:12vh 14px 20px;z-index:120;}
.cmdp-bg.open{display:flex;}
.cmdp-box{width:100%;max-width:520px;background:var(--card-solid);border:1px solid var(--cyan);border-radius:18px;overflow:hidden;}
.cmdp-in{width:100%;border:0;border-bottom:1px solid var(--b);border-radius:0;padding:14px 16px;font-size:15px;background:transparent;color:var(--t);}
.cmdp-in:focus{}
.cmdp-list{max-height:340px;overflow-y:auto;padding:6px;}
.cmdp-item{display:flex;align-items:center;justify-content:space-between;width:100%;text-align:left;padding:10px 12px;border-radius:11px;border:1px solid transparent;background:transparent;color:var(--t);font-weight:600;font-size:13.5px;cursor:pointer;}
.cmdp-item:hover,.cmdp-item.sel{background:rgba(56,189,248,0.14);border-color:rgba(56,189,248,0.35);}
.tog-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin:10px 0;}
.tog-card{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 13px;border-radius:12px;background:var(--card-solid);border:1px solid var(--b);cursor:pointer;font-size:13px;font-weight:600;}
.tog-card:hover{border-color:var(--cyan);}
.tog-card input{width:18px;height:18px;margin:0;cursor:pointer;}
.studioGrid,.swatches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.studioGrid{gap:30px;margin-top:20px}.studio label{display:grid;gap:6px;margin-bottom:13px;font-size:13px}
.studio input,.studio textarea,.studio select{width:100%;min-width:0;max-width:100%}
.studio .swatch{min-height:80px;white-space:normal;border:1px solid transparent}
.studio .swatch[aria-pressed=true]{outline:2px solid currentColor;outline-offset:3px}
#banner{border-radius:16px;padding:30px 18px;margin-bottom:20px;font-weight:800;overflow-wrap:anywhere}
#resources{margin-left:auto;font-size:12px;font-variant-numeric:tabular-nums}
@media(max-width:740px){.studioGrid{grid-template-columns:1fr}.studio .swatch{min-height:60px}.swatches{gap:10px}}
:root{color-scheme:light;--bg:#f5f6fa;--surface:#fff;--ink:#1a2039;--sub:#59637a;--edge:#dfe3ed;--soft:#eeedff;--tone:#5142ca;--fill:#5647d8;--ok:#087957;--bad:#bc314a;--w:#965500;--paper:#f6f7fb;--shadow:0 3px 8px #181c4406}
html[data-t=dark],html[data-theme=dark]{color-scheme:dark;--bg:#111324;--surface:#1b1e33;--ink:#f7f7ff;--sub:#b2bad3;--edge:#353953;--soft:#302e58;--tone:#bcb5ff;--fill:#6051db;--ok:#62dfb8;--bad:#ff98ac;--w:#ffc371;--paper:#14172a}
html{--bg2:var(--bg);--card:var(--surface);--card-solid:var(--surface);--navbg:var(--surface);--glass:var(--surface);--glass2:var(--soft);--t:var(--ink);--tx:var(--ink);--text:var(--ink);--m:var(--sub);--mu:var(--sub);--muted:var(--sub);--b:var(--edge);--line:var(--edge);--border:var(--edge);--b2:var(--tone);--line2:var(--tone);--a:var(--tone);--a2:var(--fill);--ac:var(--tone);--ac2:var(--tone);--ac3:var(--tone);--ac4:var(--tone);--ac-dark:var(--fill);--accent:var(--tone);--accent2:var(--tone);--cyan:var(--tone);--violet:var(--tone);--in:var(--paper);--code:var(--paper);--inner:var(--paper);--pre-bg:var(--paper);--tbl-hover:var(--paper);--warn:var(--w);--r:14px;--sh:var(--shadow)}
*{box-sizing:border-box;margin:0;min-width:0}
body{font:15px/1.55 system-ui,"Segoe UI",sans-serif;background:var(--bg);color:var(--ink);min-height:100vh;padding-bottom:40px}
button,input,select,textarea{font:inherit;color:inherit;max-width:100%}
a{color:var(--tone);text-decoration:none;cursor:pointer}
h1,h2,h3,.k b,.stat b{letter-spacing:-.035em;line-height:1.22}
h2{font-size:26px}h3{font-size:17px;margin-bottom:12px}
:focus-visible{outline:3px solid var(--tone);outline-offset:3px}
.hide{display:none!important}
.shell,.wrap,.admin-header,.head-row,#tb,.dnav{width:min(1120px,94%);margin-inline:auto}
.topbar-wrap,header.top,.tabs-bar{background:var(--surface);border-bottom:1px solid var(--edge)}
.admin-header,.head-row,.logo,.head-acts,#tb,.dnav{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.admin-header,.head-row{min-height:72px;padding:12px 0;justify-content:space-between}
.brand-title h1,.brand-txt strong{font-size:18px;font-weight:750;letter-spacing:-.045em}
.logo{cursor:pointer}.logo b,.admin-header-logo{display:grid;place-items:center;background:var(--fill);color:white;width:36px;height:36px;border-radius:11px;font-weight:800;font-size:21px}
button,.btn,.hbtn,input,textarea,select{border:1px solid var(--edge);padding:9px 13px;border-radius:10px;background:var(--paper);font-size:14px}
button,.btn,.hbtn{cursor:pointer;font-weight:650;background:var(--fill);color:white;border-color:transparent;transition:background-color .15s,opacity .15s}
button.g,.hbtn,.btn.ghost,button.ghost,#tb button,.dnav a{background:var(--surface);color:var(--ink);border-color:var(--edge)}
button.r,.danger,.btn.danger{background:#b62945;color:white}
button:hover,.btn:hover,.hbtn:hover{opacity:.86}button:disabled{opacity:.55;cursor:wait}
#tb,.dnav{gap:4px;padding:9px 0}
#tb button,.dnav a,#more{font-size:14px;padding:8px 14px;border:0;border-radius:9px;font-weight:600;color:var(--sub)}
#more{max-width:188px;margin-left:auto}
#tb button.on,.dnav a.a,#more.on,#tb button:hover,.dnav a:hover{color:var(--tone);background:var(--soft)}
.shell,#appMain{padding-top:22px}
.card,.stat,.k,.cat,.tool{background:var(--surface);border:1px solid var(--edge);border-radius:16px;box-shadow:var(--shadow)}
.card{padding:22px;margin:14px 0}
.sign{display:grid;grid-template-columns:44% 1fr;max-width:850px;margin:clamp(30px,10vh,112px) auto;border-radius:23px;background:var(--surface);border:1px solid var(--edge);overflow:hidden;box-shadow:0 14px 45px #2526540d}
.art{width:100%;height:100%;min-height:360px;background:#25215d}
.signform{padding:clamp(24px,4vw,54px);align-self:center}
.signform h2{font-size:30px;letter-spacing:-.05em;margin:10px 0}
.signform p{font-size:14px;color:var(--sub);margin:0 0 22px}
.signform label{display:block;font-size:13px;font-weight:650;margin-bottom:7px;text-transform:none;letter-spacing:0}
.signform input,.signform button{display:block;width:100%;padding:13px 14px;font-size:15px}
.signform button{margin-top:14px;background:var(--fill);color:#fff}
.eyebrow{color:var(--tone);font:700 11px/1.5 ui-monospace,monospace;letter-spacing:.15em}
#v>.g2,.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.g2>.k,.stats>.stat{padding:20px;border-radius:15px;background:var(--surface);text-align:left}
.g2>.k:first-child,.stats>.stat:first-child{background:var(--soft);border-color:transparent}
.g2>.k b,.stats>.stat b{font-size:23px;font-weight:700;font-variant-numeric:tabular-nums}
.bar i{background:var(--fill)}
.cmdp-box,.modal{background:var(--surface)}
@keyframes arrive{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:no-preference){.sign,#v>:first-child,.view:not(.hide),.cmdp-bg.open .cmdp-box,.tp,.modal{animation:arrive .18s ease-out}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
@media(max-width:740px){.sign{grid-template-columns:1fr;margin:20px auto;max-width:460px}.art{height:130px;min-height:0}.signform{padding:24px}.brand-title h1,.brand-txt strong{font-size:16px}.signform h2{font-size:26px}.admin-header,.head-row,.head-acts{gap:6px}.head-acts,.admin-header{flex-wrap:wrap}.head-acts>*{flex:auto;text-align:center}.head-acts{flex:1 1 auto}.hbtn{font-size:13px;padding:7px 10px}
#tb,.dnav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}#tb button,.dnav a,#more{font-size:13px;text-align:center;padding:8px 3px;width:100%}
#v>.g2,.stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.g2>.k,.stats>.stat,.card{padding:14px}.g2>.k b,.stats>.stat b{font-size:18px}.shell,#appMain{padding-top:10px}input,textarea,select{font-size:16px!important}}
#v>.card:first-child{margin-top:0}.g2{gap:12px}.m{font-size:14px}.brand-title{min-width:98px}
#login input,#login button{width:100%}.cmdp-item{background:var(--surface);color:var(--ink)}
.cmdp-item.sel,.cmdp-item:hover{background:var(--soft)}.modal-bg,.cmdp-bg{background:#0e122166}
#v>.g2+.card{margin-top:18px}.bar i{min-height:2px}.admin-header a{font-size:14px;font-weight:650}
@media(max-width:540px){.admin-header .brand-title{flex-basis:calc(100% - 50px)}.admin-header a{margin-right:auto}}
@media(max-width:540px){.admin-header:not(:has(#admBrandH1)) .brand-title{flex-basis:130px}.g2{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>`
const BASE = (title, inner, js) => `<!doctype html>
<html lang="en" data-t="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
${CSS}
${website.head}
</head>
<body>
${inner}
<script>
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function theme(){window.AstraWebsite.open()}
const up=s=>{s=+s||0;const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);return(d?d+'d ':'')+h+'h '+m+'m'};
const dt=t=>t?new Date(t).toLocaleString():'-';
${js}

</script>
</body>
</html>`

const STATUS_HTML = (sample = null) => BASE(
  'Abdul MD — Bot Status',
  `<div class="topbar-wrap">
     <div class="admin-header">
       <a class="admin-header-logo" href="/" aria-label="Pairing portal">A</a>
       <div class="brand-title sp">
         <h1 id="n">Abdul MD — Status</h1>

       </div>


       <button class="g" id="thBtn" style="padding:7px 12px;font-size:12.5px;">Theme</button>
     </div>
   </div>
   <div class="shell">
     <div id="ban"></div>
     <div class="card" id="o">Status load ho raha hai...</div>
     <div class="card">
       <h3>Pairing servers</h3>
       <div id="s"></div>
     </div>
     <p class="m" style="text-align:center;margin-top:16px;">
       <span class="stat-chip">Refreshes every 20 seconds</span>
     </p>
   </div>`,
  `$('#thBtn').onclick=theme;
   const D=c=>'<span class="dot '+c+'"></span>';
   async function L(){
     try{
       const j=${sample?JSON.stringify(sample):"await (await fetch('/api/public-status',{cache:'no-store'})).json()"};
       $('#n').textContent=(j.bot||'Abdul MD')+' — Status';
       const isOk=j.main==='connected'||j.main==='open';
       $('#o').innerHTML=
         '<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">'+
           D(isOk?'ok':'w')+
           '<span style="font-weight:800;font-size:13px;color:'+(isOk?'var(--ok)':'var(--w)')+'">'+(isOk?'ONLINE':'CONNECTING')+'</span>'+
         '</div>'+
         '<div class="g2">'+
           '<div class="k"><span class="m">Main Bot</span><b>'+E(j.main)+'</b></div>'+
           '<div class="k"><span class="m">Public Pairing</span><b style="color:'+(j.publicPairing?'var(--ok)':'var(--w)')+'">'+(j.publicPairing?'ON':'OFF')+'</b></div>'+
           (j.api?'<div class="k"><span class="m">API</span><b style="color:'+(j.api.ok?'var(--ok)':'var(--bad)')+'">'+(j.api.ok?'Online · '+E(j.api.ms)+'ms':'Offline')+'</b></div>':'<div class="k"><span class="m">API</span><b class="m">N/A</b></div>')+
           '<div class="k"><span class="m">Uptime</span><b>'+up(j.uptime)+'</b></div>'+
           '<div class="k"><span class="m">Pairings (24h)</span><b>'+E(j.pairs24)+'</b></div>'+
         '</div>';
       $('#ban').innerHTML=j.maintenance?'<div class="warn-ban">🛠️ Maintenance Mode: '+E(j.maintenance)+'</div>':'';
       $('#s').innerHTML=j.servers&&j.servers.length
         ? j.servers.map(s=>{
             const pct=s.max>0?Math.min(100,Math.round(s.used/s.max*100)):100;
             const clr=pct>=100?'var(--bad)':pct>=80?'var(--w)':'var(--ok)';
             return '<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--b);">'+
               D(s.enabled?(s.used<s.max?'ok':'w'):'')+
               '<span style="flex:1;font-weight:600;">'+E(s.name)+'</span>'+
               '<span class="pill">'+E(s.used)+'/'+E(s.max)+'</span>'+
               '<div style="width:72px;height:6px;border-radius:99px;background:var(--in);border:1px solid var(--b);overflow:hidden;"><div style="height:100%;width:'+pct+'%;background:'+clr+';border-radius:99px;"></div></div>'+
             '</div>';
           }).join('')
         : '<span class="m">Abhi koi server nahi bana.</span>';
     }catch{$('#o').textContent='Status load nahi ho saka.'}
   }
   L();setInterval(()=>{if(!document.hidden)L()},20000);`
)

const ADMIN_JS = `
let CSRF='', tab='overview', unreadCount=0, openTicketsCount=0;
let pendingBcToken='', CL=[], inboxSession='main', inboxChat='';

function toast(id, text, isErr){
  const el=typeof id==='string'?$(id):id;
  if(!el) return;
  el.textContent=text;
  el.className='msg '+(isErr?'err':'ok');
}

async function A(path, bodyObj, method){
  const m = method || (bodyObj!==undefined ? 'POST' : 'GET');
  const headers = {};
  if(m!=='GET' && m!=='HEAD'){
    headers['Content-Type']='application/json';
    if(CSRF) headers['x-csrf-token']=CSRF;
  }
  const r = await fetch('/admin/api/'+path, {
    method: m,
    credentials: 'same-origin',
    headers,
    body: (m!=='GET' && m!=='HEAD') ? JSON.stringify(bodyObj||{}) : undefined,
    cache: 'no-store'
  });
  const j = await r.json().catch(()=>({ok:false,error:'Server se ghalat jawab mila (HTTP '+r.status+')'}));
  if(r.status===401 && path!=='login' && path!=='me'){
    showLogin('Session expire ho gaya. Dobara login karein.');
    throw new Error('Unauthorized');
  }
  return { status: r.status, ...j };
}

let modalResolve=null;
function askConfirmPassword(title, desc){
  return new Promise(resolve=>{
    modalResolve=resolve;
    $('#mTitle').textContent=title;
    $('#mDesc').textContent=desc;
    $('#mPw').value='';
    $('#mBg').style.display='flex';
    setTimeout(()=>$('#mPw').focus(), 40);
  });
}
function closeModal(val){
  $('#mPw').value='';
  $('#mBg').style.display='none';
  if(modalResolve){ const fn=modalResolve; modalResolve=null; fn(val); }
}
$('#mCancel').onclick=()=>closeModal(null);
$('#mOk').onclick=()=>closeModal($('#mPw').value);
$('#mPw').onkeydown=e=>{ if(e.key==='Enter') closeModal($('#mPw').value); };

function showLogin(errMsg){
  closeCmdPalette(); CSRF=''; $('#v').replaceChildren();
  $('#app').style.display='none';
  $('#tabsBar').style.display='none';
  $('#cmdBtn').style.display=$('#lo').style.display='none';
  $('#login').style.display='';
  $('#pw').value='';
  if(errMsg) toast('#le', errMsg, true);
}

async function doLogin(){
  if($('#goBtn').disabled)return;
  const pw=$('#pw').value;
  if(!pw) return toast('#le','Password darj karein.',true);
  $('#goBtn').disabled=true;
  let j;
  try{j=await A('login',{password:pw},'POST')}
  catch{return toast('#le','Connection failed. Please try again.',true)}
  finally{$('#goBtn').disabled=false}
  if(!j.ok) return toast('#le',j.error||'Login fail ho gaya.',true);
  CSRF=j.csrf||'';
  $('#pw').value='';
  $('#le').className='msg';
  showApp(j.weakPassword);
}

async function doLogout(){
  try{ await A('logout',{},'POST'); }catch{}
  showLogin(''); $('#v').replaceChildren(); tab='overview';
}

const TABS = [['overview', 'Overview'], ['pairing', 'Pairing'], ['users', 'Users'], ['commands', 'Commands'], ['alerts', 'Alerts'], ['apis', 'APIs'], ['admins', 'Admins'], ['branding', 'Branding'], ['messaging', 'Broadcast'], ['channel', 'Channel'], ['env', 'Environment'], ['inbox', 'Inbox'], ['watchdog', 'Monitoring'], ['security', 'Security'], ['servers', 'Servers'], ['settings', 'Settings'], ['appearance', 'Studio'], ['system', 'System']];
function renderTabs(){
  const count=unreadCount+openTicketsCount;
  const primary=TABS.slice(0,5).map(([id,label])=>'<button data-tab="'+id+'" class="'+(id===tab?'on':'')+'">'+E(label)+(id==='alerts'&&count?' ('+E(count)+')':'')+'</button>').join('');
  const more=TABS.slice(5);
  $('#tb').innerHTML=primary+'<select id="more" aria-label="More admin sections" class="'+(more.some(([id])=>id===tab)?'on':'')+'"><option disabled selected>More</option>'+more.map(([id,label])=>'<option value="'+id+'" '+(tab===id?'selected':'')+'>'+E(label)+'</option>').join('')+'</select>';
}
$('#tb').addEventListener('change',e=>{if(e.target.id==='more'){tab=e.target.value;renderTabs();loadTab()}});

function showApp(weak){
  $('#login').style.display='none';
  $('#tabsBar').style.display='';
  $('#app').style.display='';
  $('#cmdBtn').style.display=$('#lo').style.display='';
  $('#weakBan').style.display=weak?'':'none';
  renderTabs();
  loadTab();
}

const K=(a,b)=>'<div class="k"><span class="m">'+E(a)+'</span><b>'+E(b)+'</b></div>';
const D=c=>'<span class="dot '+c+'"></span>';

async function loadTab(){
  $('#v').innerHTML='<div class="card"><span class="m">Data load ho raha hai...</span></div>';
  try{
    if(V[tab]) await V[tab]();
  }catch(e){
    if(e.message!=='Unauthorized') $('#v').innerHTML='<div class="card"><div class="msg err" style="display:block">Load error: '+E(e.message)+'</div></div>';
  }
}

function telegramPanel(el){
  let timer, pending=false;
  const labels={
    idle:'Ready to link', connecting:'Connecting…', scan:'Scan with your phone',
    password:'Two-step verification', verifying:'Verifying…', linked:'Connected',
    busy:'Linking in another admin session', offline:'Disconnected',
    disabled:'Setup required', disconnecting:'Disconnecting…'
  };
  function paint(j){
    const s=j.state;
    const button=(action,title,cls='')=>'<button data-tg="'+action+'" class="'+cls+'">'+title+'</button>';
    let detail='', buttons='';
    if(s==='idle'){
      buttons=button('link','Link Telegram by QR');
      detail='Phone login ke liye apne private server terminal mein <code>npm run telegram:login</code> chalayein. Phir Refresh aur Reconnect dabayein.';
    }
    if(s==='linked'){
      detail=j.chat ? 'Sirf aapke commands chat '+E(j.chat)+' mein chalenge. .ping ya .menu bhejein.'
        : 'Commands paused. TELEGRAM_CHAT_ID mein ek chat ki ID ya Saved Messages ke liye me set karein aur restart karein.';
    }
    if(s==='offline') buttons=button('retry','Reconnect');
    if(j.saved && ['linked','offline','disabled'].includes(s)) buttons+=button('unlink','Unlink','r');
    if(!j.saved && ['connecting','scan','password','verifying'].includes(s)){
      buttons+=button('cancel','Cancel','g');
      if(s==='scan'){
        detail='Telegram → Settings → Devices → Link Desktop Device. Sirf apna account link karein. QR private rakhein.'+
          (j.qr?'<br><img class="qr" alt="Telegram login QR" src="'+E(j.qr)+'">':'<br>Refreshing QR…');
      }
      if(s==='password'){
        detail='<label>Telegram two-step password <input id="tgPw" type="password" autocomplete="off" maxlength="512"></label>';
        buttons=button('verify','Verify')+buttons;
      }
    }
    el.innerHTML='<div class="row"><h3 class="sp">Telegram • Personal account</h3><span class="pill '+(s==='linked'?'ok':'')+'">'+E(labels[s]||s)+'</span></div>'+
      (j.name?'<b>'+E(j.name)+'</b>':'')+'<p class="m">'+E(j.notice||'')+detail+'</p>'+
      '<div class="row">'+buttons+button('refresh','Refresh','g')+'</div><div id="tgMsg" class="msg" role="status"></div>';
    if(['connecting','scan','verifying','disconnecting','busy'].includes(s)) timer=setTimeout(()=>update(),2000);
  }
  async function update(action){
    if(!el.isConnected || pending)return;
    clearTimeout(timer);
    pending=true;
    try{
      const body=action?{action}:undefined;
      if(['link','retry','unlink'].includes(action)){
        body.confirmPassword=await askConfirmPassword('Telegram • '+action,
          action==='unlink'?'Telegram device remove karne ke liye admin password dein.':'Sirf apne trusted server par link karein. Admin password confirm karein.');
        if(!body.confirmPassword || !el.isConnected)return;
      }
      if(action==='verify'){
        body.password=$('#tgPw').value;
        $('#tgPw').value='';
        if(!body.password)return toast('#tgMsg','Telegram two-step password likhein.',true);
      }
      for(const b of el.querySelectorAll('button'))b.disabled=true;
      const j=await A('telegram',body);
      if(!el.isConnected)return;
      if(j.state)paint(j);
      else if(!el.querySelector('#tgMsg'))el.innerHTML='<div id="tgMsg" class="msg" role="status"></div>';
      if(!j.ok)toast('#tgMsg',j.error||j.notice||'Request expired. Refresh karke dobara try karein.',true);
    }catch{
      if(el.isConnected)el.innerHTML='<p>Connection failed.</p><button data-tg="refresh">Retry</button>';
    }finally{
      pending=false;
      for(const b of el.querySelectorAll('button'))b.disabled=false;
    }
  }
  el.onclick=e=>{
    const action=e.target.closest('button')?.dataset.tg;
    if(action)update(action==='refresh'?undefined:action);
  };
  update();
}

const V = {
  async appearance(){
    const j=await A('appearance'),s=j.settings;
    if(tab!=='appearance')return;
    const opts=(a,k)=>a.map(([v,l])=>'<option value="'+E(v)+'" '+(v===k?'selected':'')+'>'+E(l)+'</option>').join('');
    $('#v').innerHTML='<section class="card studio"><div class="row"><b>ABDUL MD &nbsp; / &nbsp; 08</b><span id="resources"></span></div>'+
      '<div class="studioGrid"><div><h2>Menu &amp; cards</h2><p class="m">Personal choices take priority over these defaults.</p>'+
      '<div class="swatches">'+j.themes.map((x,i)=>'<button class="swatch" type="button" data-theme="'+(i+1)+'" style="background:linear-gradient(115deg,'+x.bg+','+x.end+');color:'+x.ink+'">'+E(x.name)+'</button>').join('')+'</div></div>'+
      '<form id="studioForm"><div id="banner"></div><label>Language<select id="locale">'+opts(j.languages,s.lang||'roman')+'</select></label>'+
      '<label>Menu<select id="menuType">'+opts([['rich','Interactive'],['text','Text only']],s.style||'rich')+'</select></label>'+
      '<label>Menu caption<input id="menuCaption" maxlength="240" value="'+E(s.caption||'')+'"></label>'+
      '<label>Welcome<textarea id="welcomeText" maxlength="700" placeholder="Khush aamdeed, {mention}!">'+E(s.welcomeText||'')+'</textarea></label>'+
      '<label>Goodbye<textarea id="goodbyeText" maxlength="700" placeholder="Allah Hafiz, {mention}!">'+E(s.goodbyeText||'')+'</textarea></label>'+
      '<p class="m">{name} · {number} · {mention} · {group} · {members} · {date} · {time}</p><button class="ok">Save defaults</button> <output id="studioMsg"></output></form></div></section>';
    let selected=s.theme||1;
    function draw(){
      const x=j.themes[selected-1],b=$('#banner');
      b.style.background='linear-gradient(110deg,'+x.bg+','+x.end+')';b.style.color=x.ink;
      b.textContent='Abdul MD   /   '+x.name+'   •   '+($('#menuCaption').value||'Assalam o Alaikum');
      document.querySelectorAll('.swatch').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.theme===selected)));
    }
    document.querySelectorAll('.swatch').forEach(btn=>btn.onclick=()=>{selected=+btn.dataset.theme;draw()});
    $('#menuCaption').oninput=draw;draw();
    $('#studioForm').onsubmit=async ev=>{
      ev.preventDefault();
      const o=$('#studioMsg');
      try{
        const r=await A('appearance',{theme:selected,lang:$('#locale').value,style:$('#menuType').value,caption:$('#menuCaption').value,welcomeText:$('#welcomeText').value,goodbyeText:$('#goodbyeText').value});
        o.textContent=r.ok?'Saved':r.error;
      }catch{o.textContent='Could not save'}
    };
    const slot=$('#resources');
    function tick(x){
      if(!slot.isConnected)return;
      slot.textContent=x.status+'   /   CPU avg '+x.cpu+'%   /   RAM '+x.rss+' MiB';
      setTimeout(()=>{if(slot.isConnected)A('appearance').then(tick).catch(()=>{slot.textContent='Offline'})},5000);
    }
    tick(j);
  },
  async overview(){
    const o=await A('overview');
    unreadCount=o.unreadAlerts||0; openTicketsCount=o.openTickets||0;
    $('#weakBan').style.display=o.weakPassword?'':'none';
    renderTabs();
    const mx=Math.max(1,...(o.pairs?.perHour||[1]));
    $('#v').innerHTML=
      '<section class="card"><h3>ASTRA V9 · Operations</h3><div id="pulse" class="g2"></div><p class="m" id="fresh">Connecting…</p></section>'+
      '<div class="g2">'+
        K('Main Bot', o.main+(o.mainPhone?' (+'+o.mainPhone+')':''))+
        K('Pairs 24h (OK/Fail)', (o.pairs?.ok24||0)+' / '+(o.pairs?.fail24||0))+
        K('Plugins Loaded', o.plugins)+
        K('Alerts / Tickets', unreadCount+' / '+openTicketsCount)+
      '</div>'+
      '<div class="card"><h3>Successful pairings · Last 24 hours</h3><div class="bar">'+(o.pairs?.perHour||[]).map(n=>'<i title="'+E(n)+'" style="height:'+Math.round(n/mx*100)+'%"></i>').join('')+'</div></div>'+
      '<div class="card"><h3>Pairing and maintenance</h3>'+
        '<div class="row" style="margin-bottom:12px">'+
          '<span class="sp">🌐 Public Pairing Site: <b class="pill '+(o.publicPairing?'ok':'bad')+'">'+(o.publicPairing?'ON':'OFF')+'</b></span>'+
          '<button class="'+(o.publicPairing?'r':'ok')+'" data-act="tog-pubpair" data-val="'+(!o.publicPairing)+'">'+(o.publicPairing?'Public Pairing OFF Karein':'Public Pairing ON Karein')+'</button>'+
        '</div>'+
        '<div class="row">'+
          '<input id="mr" class="sp" placeholder="Maintenance reason" value="'+E(o.maint?.reason||'')+'">'+
          '<button class="'+(o.maint?.enabled?'ok':'r')+'" data-act="tog-maint" data-val="'+(!o.maint?.enabled)+'">'+(o.maint?.enabled?'Maintenance OFF':'Maintenance ON')+'</button>'+
        '</div>'+
        '<p class="m" style="margin-top:10px">Public Status Page: <a href="/status" target="_blank" style="color:var(--a)">/status</a> · Pairing Portal: <a href="/" target="_blank" style="color:var(--a)">/</a> · Deploy Mode: <b style="color:var(--ok)">Clean Git Sync</b></p>'+
      '</div>';
    const slot=$('#pulse'), fresh=$('#fresh');
    async function refresh(){
      if(!slot.isConnected) return;
      if(!document.hidden) {
        try {
          const p=await A('pulse');
          if(!p.ok) throw Error();
          slot.innerHTML=K('Last run failed',p.health.failed)+K('Auto-disabled',p.health.disabled)+
            K('Timed plans',p.plans.active)+K('Expire within 24h',p.plans.due)+
            K('HTTP retries · since start',p.recovery.retries)+K('Reads recovered',p.recovery.recovered)+
            K('Commands run',p.commands)+K('Memory · RSS',p.rss+' MB')+
            K('Uptime',up(p.uptime))+K('Sessions',p.active+' / '+p.capacity);
          fresh.innerHTML='<progress aria-label="Session capacity" style="width:100%;accent-color:var(--a)" max="'+Math.max(1,p.capacity)+'" value="'+Number(p.active)+'"></progress>Updated '+E(new Date().toLocaleTimeString())+' · refreshes every 15 s';
        } catch { fresh.textContent='Offline · figures may be stale'; }
      }
      if(slot.isConnected) setTimeout(refresh,15000);
    }
    refresh();
  },

  async pairing(){
    const j=await A('pairing');
    if(tab!=='pairing'||!CSRF)return;
    const srvOpts=(j.servers||[]).map(s=>'<option value="'+E(s.id)+'">#'+E(s.id)+' '+E(s.name)+' ('+E(s.used)+'/'+E(s.max)+')</option>').join('');
    const listHtml=(j.list||[]).map(s=>
      '<tr><td>'+D(s.status==='connected'?'ok':'w')+'<b>+'+E(s.phone)+'</b> '+
      (s.verified?'<span class="pill ok">Verified</span>':'<span class="pill w">Pending</span>')+
      '<div class="m">'+E(s.serverName)+' · '+E(s.status)+(s.connectedAt?' · '+E(dt(s.connectedAt)):'')+
      '<br>Expiry: '+(s.expiry?E(new Date(s.expiry).toLocaleDateString()):'Never')+'</div></td>'+
      '<td><div class="row">'+
        '<button class="g" data-act="sb-restart" data-phone="'+E(s.phone)+'">Restart</button>'+
        '<button class="g" data-act="sb-expiry" data-phone="'+E(s.phone)+'">Expiry</button>'+
        '<button class="g" data-act="'+(s.verified?'v-unverify':'v-verify')+'" data-phone="'+E(s.phone)+'">'+(s.verified?'Unverify':'Verify')+'</button>'+
        '<button class="r" data-act="sb-unpair" data-phone="'+E(s.phone)+'">Unpair</button>'+
      '</div></td></tr>'
    ).join('') || '<tr><td colspan="2" class="m">Abhi koi paired user session nahi hai.</td></tr>';

    const chHtml=(j.forcejoin?.channels||[]).map((c,i)=>
      '<div class="row subbox"><span class="sp">'+E(c.url||c.jid||c.code)+'</span><button class="r" data-act="fj-delch" data-idx="'+E(i)+'">Delete</button></div>'
    ).join('')||'<div class="m">Koi channel add nahi hai.</div>';
    const gcHtml=(j.forcejoin?.groups||[]).map((g,i)=>
      '<div class="row subbox"><span class="sp">'+E(g.url||g.code)+'</span><button class="r" data-act="fj-delgc" data-idx="'+E(i)+'">Delete</button></div>'
    ).join('')||'<div class="m">Koi group add nahi hai.</div>';

    $('#v').innerHTML=
      '<div class="card"><h3>🤖 Main Bot Pairing</h3>'+
        '<div class="m" style="margin-bottom:8px">Status: <b>'+E(j.main?.status||'unknown')+'</b>'+(j.main?.phone?' · +'+E(j.main.phone):'')+'</div>'+
        '<div class="row">'+
          '<input id="mpPhone" class="sp" placeholder="Owner WhatsApp Number (923XXXXXXXXX)">'+
          '<button data-act="main-pair" data-mode="code">Code Pair</button>'+
          '<button class="g" data-act="main-pair" data-mode="qr">QR Pair</button>'+
        '</div><div id="mpOut"></div>'+
      '</div>'+
      '<section class="card" id="telegramDevice">Loading Telegram…</section>'+
      '<div class="card"><h3>📱 User Pairing (Code & QR)</h3>'+
        '<div class="row">'+
          '<input id="upPhone" class="sp" placeholder="User Number (923XXXXXXXXX)">'+
          '<select id="upSrv"><option value="0">Auto Server</option>'+srvOpts+'</select>'+
          '<button data-act="user-pair" data-mode="code">Code</button>'+
          '<button class="g" data-act="user-pair" data-mode="qr">QR</button>'+
        '</div><div id="upOut"></div>'+
      '</div>'+
      '<div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">🔗 Linked Sub-Bots ('+(j.list||[]).length+')</h3><button class="g" data-act="sb-restart-all">Restart All</button></div>'+
        '<div class="tbl-wrap"><table>'+listHtml+'</table></div>'+
      '</div>'+
      '<div class="card"><h3>🔐 Number Verification Gate</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<span class="sp">Status: <b class="pill '+(j.verify?.enabled?'ok':'w')+'">'+(j.verify?.enabled?'ON':'OFF')+'</b> · Verified: '+E(j.verify?.verifiedCount||0)+' · Pending: '+E(j.verify?.pendingCount||0)+'</span>'+
          '<button class="g" data-act="v-toggle" data-val="'+(!j.verify?.enabled)+'">'+(j.verify?.enabled?'Gate OFF Karein':'Gate ON Karein')+'</button>'+
        '</div>'+
        '<div class="row">'+
          '<input id="vPhone" class="sp" placeholder="Number (923XXXXXXXXX)">'+
          '<button class="ok" data-act="v-verify-input">Verify</button>'+
          '<button class="r" data-act="v-unverify-input">Unverify</button>'+
        '</div><div id="vMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>📢 Auto-Follow Channels & Auto-Join Groups</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<span class="sp">Auto-Join Status: <b class="pill '+(j.forcejoin?.enabled?'ok':'bad')+'">'+(j.forcejoin?.enabled?'ON':'OFF')+'</b></span>'+
          '<button class="g" data-act="fj-toggle" data-val="'+(!j.forcejoin?.enabled)+'">'+(j.forcejoin?.enabled?'OFF Karein':'ON Karein')+'</button>'+
        '</div>'+
        '<div class="row" style="margin-bottom:8px"><input id="fjCh" class="sp" placeholder="Channel URL / code / JID"><button data-act="fj-addch">Add Channel</button></div>'+chHtml+
        '<div class="row" style="margin:10px 0 8px"><input id="fjGc" class="sp" placeholder="WhatsApp Group Invite URL"><button data-act="fj-addgc">Add Group</button></div>'+gcHtml+
        '<div id="fjMsg" class="msg"></div>'+
      '</div>';
    telegramPanel($('#telegramDevice'));
  },

  async servers(){
    const j=await A('servers');
    const rows=(j.servers||[]).map(s=>
      '<tr><td>'+D(s.enabled?(s.used<s.max?'ok':'w'):'')+'<b>#'+E(s.id)+' '+E(s.name)+'</b><div class="m">Region: '+E(s.region||'Global')+' · Slots: <b>'+E(s.used)+'/'+E(s.max)+'</b></div></td>'+
      '<td><div class="row">'+
        '<button class="g" data-act="srv-edit" data-id="'+E(s.id)+'" data-name="'+E(s.name)+'" data-slots="'+E(s.max)+'" data-region="'+E(s.region||'Global')+'">Edit</button>'+
        '<button class="g" data-act="srv-toggle" data-id="'+E(s.id)+'" data-val="'+(!s.enabled)+'">'+(s.enabled?'OFF':'ON')+'</button>'+
        '<button class="g" data-act="srv-health" data-id="'+E(s.id)+'">Reset Health</button>'+
        '<button class="r" data-act="srv-del" data-id="'+E(s.id)+'">Delete</button>'+
      '</div></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi server nahi mila.</td></tr>';

    $('#v').innerHTML=
      '<div class="card"><h3>➕ Naya Server Banayein (0–50 Slots)</h3>'+
        '<div class="row">'+
          '<input id="sn" class="sp" placeholder="Server Name (e.g. Abdul PK-1)">'+
          '<input id="ss" type="number" min="0" max="50" value="50" style="width:90px" placeholder="Slots">'+
          '<input id="sr" style="width:130px" value="Global" placeholder="Region">'+
          '<button data-act="srv-add">Add Server</button>'+
        '</div><div id="srvMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>Pairing servers ('+(j.servers||[]).length+' · Total Capacity: '+E(j.capacity||0)+')</h3><div class="tbl-wrap"><table>'+rows+'</table></div></div>';
  },

  async users(){
    const j=await A('users');
    const banRows=(j.bans||[]).map(b=>
      '<tr><td><b>+'+E(b.id)+'</b><div class="m">Reason: '+E(b.reason||'-')+'</div></td><td><button class="g" data-act="u-unban" data-phone="'+E(b.id)+'">Unban</button></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi banned user nahi hai.</td></tr>';

    const premRows=(j.premiums||[]).map(x=>
      '<tr><td><b>+'+E(x.id)+'</b><div class="m">'+E(x.left)+' · '+E(new Date(x.exp).toLocaleString())+'</div></td><td><button data-act="renew30" data-phone="'+E(x.id)+'">+30 days</button> <button class="r" data-act="u-rmprem" data-phone="'+E(x.id)+'">Remove</button></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi active premium user nahi hai.</td></tr>';

    const promoRows=(j.promos||[]).map(c=>
      '<tr><td><b>'+E(c.code)+'</b><div class="m">'+E(c.days)+' din · Uses: '+E((c.usedBy||[]).length)+'/'+E(c.maxUses)+'</div></td><td><button class="r" data-act="promo-del" data-code="'+E(c.code)+'">Delete</button></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi promo code nahi bana.</td></tr>';

    $('#v').innerHTML=
      '<div class="card"><h3>🔍 User Search & Dossier (Total DB Users: '+E(j.totalUsers||0)+')</h3>'+
        '<div class="row"><input id="uq" class="sp" placeholder="WhatsApp Number (923XXXXXXXXX)"><button data-act="u-search">Search</button></div>'+
        '<div id="uDossier"></div>'+
      '</div>'+
      '<div class="card"><h3>⚡ Quick User Actions (Ban / Premium / Limit)</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<input id="uaPh" class="sp" placeholder="Phone (923XXXXXXXXX)">'+
          '<input id="uaVal" style="width:160px" placeholder="Days / Limit / Reason">'+
        '</div>'+
        '<div class="row">'+
          '<button class="r" data-act="ua-ban">WA Ban</button>'+
          '<button class="g" data-act="ua-unban">WA Unban</button>'+
          '<button class="ok" data-act="ua-prem">Add Premium (Days)</button>'+
          '<button class="g" data-act="ua-rmprem">Remove Premium</button>'+
          '<button class="g" data-act="ua-limit">Set Limit</button>'+
          '<button class="g" data-act="u-premsweep">Sweep Expired</button>'+
        '</div><div id="uMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>🎁 Promo Codes</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<input id="pcCode" class="sp" placeholder="Custom Code (optional)">'+
          '<input id="pcDays" type="number" min="1" max="3650" value="7" style="width:90px" placeholder="Days">'+
          '<input id="pcMax" type="number" min="1" max="1000" value="1" style="width:90px" placeholder="Max Uses">'+
          '<button data-act="promo-add">Create</button>'+
        '</div><div class="tbl-wrap"><table>'+promoRows+'</table></div>'+
      '</div>'+
      '<div class="card"><h3>💎 Active Premium Users ('+(j.premiums||[]).length+')</h3><div class="tbl-wrap"><table>'+premRows+'</table></div></div>'+
      '<div class="card"><h3>🔨 WhatsApp Banned Users ('+(j.bans||[]).length+')</h3><div class="tbl-wrap"><table>'+banRows+'</table></div></div>';
  },

  async inbox(){
    const sRes = await A('inbox/sessions');
    const sessions = sRes.sessions || [];
    if(!sessions.some(s => s.key === inboxSession) && sessions.length) inboxSession = sessions[0].key;
    const tRes = await A('inbox/threads?session=' + encodeURIComponent(inboxSession));
    const threads = tRes.threads || [];
    if(inboxChat && !threads.some(t => t.jid === inboxChat)) inboxChat = threads[0]?.jid || '';
    if(!inboxChat && threads.length) inboxChat = threads[0].jid;

    let mRes = { thread: null, messages: [] };
    if(inboxChat){
      mRes = await A('inbox/messages?session=' + encodeURIComponent(inboxSession) + '&chat=' + encodeURIComponent(inboxChat));
    }

    const sOpts = sessions.map(s =>
      '<option value="'+E(s.key)+'" '+(s.key===inboxSession?'selected':'')+'>'+E(s.label)+' · '+(s.online?'Online':'Offline')+' ('+E(s.threads)+' chats'+(s.unread?', '+E(s.unread)+' new':'')+')</option>'
    ).join('') || '<option value="main">Main Bot</option>';

    const tHtml = threads.map(t =>
      '<button type="button" class="inbox-item '+(t.jid===inboxChat?'on':'')+'" data-act="ib-open" data-jid="'+E(t.jid)+'">'+
        '<div class="row" style="justify-content:space-between;gap:4px"><b>'+E(t.title)+'</b>'+(t.unread?'<span class="badge">'+E(t.unread)+'</span>':'')+'</div>'+
        '<div class="m" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px">'+E(t.lastText||'')+'</div>'+
      '</button>'
    ).join('') || '<div class="m" style="padding:10px">Is session par abhi koi recent message nahi aaya.</div>';

    const mHtml = (mRes.messages||[]).map(m =>
      '<div class="bubble '+(m.fromMe?'out':'in')+'">'+
        '<span class="bm">'+E(m.name)+' · '+E(new Date(m.ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}))+'</span>'+
        E(m.text)+
      '</div>'
    ).join('') || '<div class="m" style="margin:auto">Chat select karein ya naye messages ka intezar karein.</div>';

    $('#v').innerHTML =
      '<div class="card">'+
        '<div class="row" style="margin-bottom:12px">'+
          '<h3 class="sp" style="margin:0">💬 Live Sub-Bot Mini Inbox</h3>'+
          '<select id="ibSess" style="min-width:220px" data-act="ib-sess">'+sOpts+'</select>'+
          '<button class="g" data-act="ib-refresh">↻ Refresh</button>'+
        '</div>'+
        '<div class="inbox-grid">'+
          '<div class="inbox-list">'+tHtml+'</div>'+
          '<div class="inbox-chat">'+
            '<div class="m" style="margin-bottom:6px">Selected Chat: <b>'+E(mRes.thread?.title || inboxChat || 'None')+'</b>'+(inboxChat?' <span class="pill">'+E(inboxChat)+'</span>':'')+'</div>'+
            '<div class="inbox-msgs" id="ibMsgs">'+mHtml+'</div>'+
            '<div class="row">'+
              '<input id="ibReply" class="sp" placeholder="Direct WhatsApp reply likhein..." '+(inboxChat?'':'disabled')+'>'+
              '<button data-act="ib-send" '+(inboxChat?'':'disabled')+'>Send ➤</button>'+
            '</div>'+
            '<div id="ibMsg" class="msg"></div>'+
          '</div>'+
        '</div>'+
      '</div>';
    const box = $('#ibMsgs');
    if(box) box.scrollTop = box.scrollHeight;
  },

  async watchdog(){
    const j = await A('watchdog');
    const w = j.watchdog || { config: {}, snapshot: {}, events: [] };
    const c = w.config || {};
    const s = w.snapshot || {};
    const va = j.voiceai || {};

    const evRows = (w.events||[]).map(ev =>
      '<tr><td class="m">'+E(dt(ev.t))+'</td><td><b>'+E(ev.title)+'</b><div class="m">'+E(ev.message)+'</div></td><td>'+(ev.waSent?'<span class="pill ok">WA Sent</span>':'<span class="pill">Logged</span>')+'</td></tr>'
    ).join('') || '<tr><td colspan="3" class="m">Abhi koi watchdog alert trigger nahi hua (sab theek chal raha hai).</td></tr>';

    $('#v').innerHTML =
      '<div class="g2">'+
        K('Online Sub-Bots', s.onlineSubbots ?? 0)+
        K('ABDUL X TECH API', s.apiConfigured ? (s.apiOk ? 'Online ('+s.apiMs+' ms)' : 'DOWN ('+(s.apiError||'Err')+')') : 'Not Configured')+
        K('Last Checked', s.checkedAt ? new Date(s.checkedAt).toLocaleTimeString() : 'Pending')+
      '</div>'+
      '<div class="card">'+
        '<div class="row" style="margin-bottom:10px">'+
          '<h3 class="sp" style="margin:0">🩺 Automated Watchdog Alerts</h3>'+
          '<button class="g" data-act="wd-check">🔍 Check Now</button>'+
          '<button class="ok" data-act="wd-test">📲 Send Test WA Alert</button>'+
        '</div>'+
        '<div class="row" style="margin-bottom:10px">'+
          '<label class="m"><input type="checkbox" id="wdEn" '+(c.enabled?'checked':'')+'> Watchdog Active</label>'+
          '<label class="m"><input type="checkbox" id="wdWa" '+(c.notifyWhatsApp?'checked':'')+'> WhatsApp Owner Alert</label>'+
          '<label class="m"><input type="checkbox" id="wdRam" '+(c.alertRam?'checked':'')+'> RAM Alert</label>'+
          '<label class="m"><input type="checkbox" id="wdSb" '+(c.alertSubbot?'checked':'')+'> Sub-Bot Offline</label>'+
          '<label class="m"><input type="checkbox" id="wdApi" '+(c.alertApi?'checked':'')+'> API Down</label>'+
        '</div>'+
        '<div class="row" style="margin-bottom:10px">'+
          '<div class="sp"><div class="m">RAM Threshold (%)</div><input id="wdThresh" type="number" min="50" max="99" value="'+E(c.ramThresholdPct||85)+'" style="width:100%"></div>'+
          '<div class="sp"><div class="m">Cooldown (Minutes)</div><input id="wdCool" type="number" min="1" max="180" value="'+E(c.cooldownMin||15)+'" style="width:100%"></div>'+
          '<div class="sp"><div class="m">Owner WA Number</div><input id="wdOwner" value="'+E(c.ownerPhone||c.effectiveOwner||'')+'" placeholder="923XXXXXXXXX" style="width:100%"></div>'+
        '</div>'+
        '<button data-act="wd-save">💾 Save Watchdog Settings</button>'+
        '<div id="wdMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card">'+
        '<h3>🎙️ Voice-Note AI Controls (Urdu · English · Hindi · Arabic)</h3>'+
        '<p class="m" style="margin-bottom:10px">WhatsApp chats mein <code>.voiceai on/off</code> ya <code>.transcribe</code> use karein, ya yahan se global defaults control karein.</p>'+
        '<div class="row" style="margin-bottom:10px">'+
          '<label class="m"><input type="checkbox" id="vaGlobal" '+(va.globalDm?'checked':'')+'> Global Auto-DM Voice AI</label>'+
          '<label class="m"><input type="checkbox" id="vaVoice" '+(va.replyAsVoice!==false?'checked':'')+'> Reply as Voice Note (PTT)</label>'+
          '<label class="m"><input type="checkbox" id="vaTr" '+(va.sendTranscript!==false?'checked':'')+'> Show Transcript Caption</label>'+
          '<span class="pill">Active Chats: '+E(va.enabledChats||0)+'</span>'+
        '</div>'+
        '<button data-act="va-save">💾 Save Voice-Note AI Defaults</button>'+
        '<div id="vaMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>📜 Recent Watchdog Events</h3><div class="tbl-wrap"><table><tr><th>Time</th><th>Alert</th><th>Delivery</th></tr>'+evRows+'</table></div></div>';
  },

  async messaging(){
    pendingBcToken='';
    $('#v').innerHTML=
      '<div class="card"><h3>✉️ Single WhatsApp Message (Rate limit: 10/min)</h3>'+
        '<div class="row" style="margin-bottom:8px"><input id="waTo" class="sp" placeholder="Number (923XXXXXXXXX)"></div>'+
        '<textarea id="waTxt" placeholder="WhatsApp message likhein..."></textarea>'+
        '<div class="row" style="margin-top:8px"><button data-act="wa-send">Send Message</button></div>'+
        '<div id="waMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>📢 Sub-Bots Broadcast (Confirm Step + 60s Rate Limit)</h3>'+
        '<p class="m">Pehle Preview par click karein, recipients count check karein, phir Confirm & Send dabayein.</p>'+
        '<textarea id="bcTxt" placeholder="Announcement text jo sab connected sub-bots ko jayega..."></textarea>'+
        '<div class="row" style="margin-top:8px"><button data-act="bc-preview">Step 1: Preview Broadcast</button></div>'+
        '<div id="bcBox"></div><div id="bcMsg" class="msg"></div>'+
      '</div>';
  },

  async branding(){
    const j=await A('branding');
    const b=j.branding||{};
    if(b.botname && $('#admBrandH1')) $('#admBrandH1').textContent = b.botname + ' Admin Panel';
    $('#v').innerHTML=
      '<div class="card"><h3>🎨 Live Bot Branding & Customization (2-Way Synced)</h3>'+
        '<p class="m">Yahan ya WhatsApp (<code>.botname</code>, <code>.ownername</code>, <code>.ownernumber</code>, <code>.botmusic</code>) se koi bhi change foran Website, Pairing Portal aur sab paired users par live update hota hai.</p>'+
        '<div class="subbox"><label class="m">🤖 Bot Name</label><input id="brBot" style="width:100%;margin-top:4px" value="'+E(b.botname||'')+'"></div>'+
        '<div class="row">'+
          '<div class="subbox sp"><label class="m">👑 Owner Name</label><input id="brOwn" style="width:100%;margin-top:4px" value="'+E(b.ownername||'')+'"></div>'+
          '<div class="subbox sp"><label class="m">📞 Owner Number (e.g. 923XXXXXXXXX)</label><input id="brNum" style="width:100%;margin-top:4px" value="'+E(b.ownernumber||'')+'" placeholder="923XXXXXXXXX"></div>'+
        '</div>'+
        '<div class="subbox"><label class="m">💬 Bio / Description</label><input id="brBio" style="width:100%;margin-top:4px" value="'+E(b.bio||'')+'"></div>'+
        '<div class="row">'+
          '<div class="subbox sp"><label class="m">🔖 Footer</label><input id="brFoot" style="width:100%;margin-top:4px" value="'+E(b.footer||'')+'"></div>'+
          '<div class="subbox sp"><label class="m">🎨 Sticker Pack Name</label><input id="brStick" style="width:100%;margin-top:4px" value="'+E(b.stickername||'')+'"></div>'+
        '</div>'+
        '<div class="subbox"><label class="m">📢 Promo Line</label><input id="brPromo" style="width:100%;margin-top:4px" value="'+E(b.menuPromo||'')+'"></div>'+
        '<div class="subbox"><label class="m">Upload Menu Song (MP3, max 8 MB)</label><input type="file" id="brSong" accept=".mp3,audio/mpeg"><label class="m">🎵 Menu Music URL (Direct MP3 / Catbox)</label><input id="brMusic" style="width:100%;margin-top:4px" value="'+E(b.menuAudio||'')+'" placeholder="https://files.catbox.moe/xxxxxx.mp3">'+
          '<label class="m" style="display:flex;align-items:center;gap:8px;margin-top:8px"><input type="checkbox" id="brAudioOn" '+(b.menuWithAudio!==false?'checked':'')+'> 🎵 Menu ke sath MP3 Song bhejein</label>'+
        '</div>'+
        '<button data-act="br-save">💾 Save & Sync Branding Live</button><div id="brMsg" class="msg"></div>'+
      '</div>';
  },

  async channel(){
    const j=await A('channel');
    const chs=j.channels||[];
    const defId=j.defaultId||'';
    const rows=chs.map(c=>
      '<tr><td><b>'+E(c.name)+'</b> '+(c.id===defId?'<span class="pill ok">Default</span>':'')+
        '<div class="m">'+E(c.link)+'</div><div class="m"><code>'+E(c.jid)+'</code></div></td>'+
      '<td><div class="row">'+
        (c.id===defId?'':'<button class="g" data-act="ch-def" data-id="'+E(c.id)+'">Set Default</button>')+
        '<button class="g" data-act="ch-edit" data-id="'+E(c.id)+'" data-name="'+E(c.name)+'" data-link="'+E(c.link)+'" data-jid="'+E(c.jid)+'">Edit</button>'+
        '<button class="r" data-act="ch-del" data-id="'+E(c.id)+'" data-name="'+E(c.name)+'">Delete</button>'+
      '</div></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi channel saved nahi hai.</td></tr>';
    $('#v').innerHTML=
      '<div class="card"><h3>📢 Channel Display Toggles</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<label class="m"><input type="checkbox" id="chMenuBtn" '+(j.showMenuButton?'checked':'')+'> Show View Channel button in .menu</label>'+
          '<label class="m"><input type="checkbox" id="chFwdLbl" '+(j.showForwardLabel?'checked':'')+'> Show Forwarded-from-channel label</label>'+
        '</div>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<label class="m">Apply label to:</label>'+
          '<select id="chScope"><option value="menu" '+(j.forwardScope!=='all'?'selected':'')+'>Menu only</option><option value="all" '+(j.forwardScope==='all'?'selected':'')+'>All bot replies</option></select>'+
          '<button data-act="ch-toggles">Save Toggles</button>'+
        '</div><div id="chTogMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3 id="chFormTitle">➕ Add / Edit Channel</h3>'+
        '<input type="hidden" id="chEditId" value="">'+
        '<div class="row" style="margin-bottom:8px">'+
          '<input id="chName" class="sp" placeholder="Channel Name (1-60 chars)">'+
          '<input id="chLink" class="sp" placeholder="https://whatsapp.com/channel/...">'+
        '</div>'+
        '<div class="row">'+
          '<input id="chJid" class="sp" placeholder="120363xxxxxxxx@newsletter">'+
          (j.canResolveLink?'<button class="g" data-act="ch-resolve">Get JID from link</button>':'')+
          '<button data-act="ch-save">Save Channel</button>'+
          '<button class="g" data-act="ch-clear">Clear</button>'+
        '</div><div id="chMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>📋 Saved Channels ('+chs.length+')</h3><div class="tbl-wrap"><table>'+rows+'</table></div></div>';
  },

  async apis(){
    const [j, ks]=await Promise.all([A('api'), A('keystatus')]);
    const epRows=(j.endpoints||[]).map(e=>
      '<tr><td><b>.'+E(e.name)+'</b> <span class="pill '+(e.public?'ok':'w')+'">'+(e.public?'Public':'Owner')+'</span><div class="m">'+E(e.host)+(e.hasKey?' · Key saved':'')+'</div></td>'+
      '<td><div class="row">'+
        '<button class="g" data-act="api-test" data-name="'+E(e.name)+'">Test</button>'+
        '<button class="g" data-act="api-pub" data-name="'+E(e.name)+'" data-val="'+(!e.public)+'">'+(e.public?'Make Private':'Make Public')+'</button>'+
        '<button class="r" data-act="api-del" data-name="'+E(e.name)+'">Delete</button>'+
      '</div></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi custom URL command add nahi hai.</td></tr>';

    const keyRows=(j.keys||[]).map(x=>
      '<tr><td><b>'+E(x.name)+'</b> <span class="m">'+E(x.masked)+'</span></td><td><button class="r" data-act="api-del" data-name="'+E(x.name)+'">Delete</button></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi custom API key saved nahi hai.</td></tr>';

    const envKeyRows=((ks&&ks.keys)||[]).map(k=>
      '<tr><td><b>'+E(k.name)+'</b></td>'+
      '<td><span class="pill '+(k.set?'ok':'bad')+'">'+(k.set?'SET':'MISSING')+'</span></td>'+
      '<td>'+(k.testable?'<button class="g" data-act="ks-test" data-name="'+E(k.name)+'">Test</button>':'<span class="m">-</span>')+'</td></tr>'
    ).join('')||'<tr><td colspan="3" class="m">Unavailable</td></tr>';

    $('#v').innerHTML=
      '<div class="card"><h3>'+D(j.ok?'ok':'')+'Private ABDUL X TECH API</h3>'+
        (!j.configured
          ? '<p class="m">Railway Variables mein <b>ABDUL_API_URL</b> aur <b>ABDUL_API_KEY</b> set karein.</p>'
          : '<div class="m">'+E(j.url)+' · '+E(j.ms)+' ms'+(j.error?' · '+E(j.error):'')+'</div>'+
            (j.ok?'<div class="g2" style="margin-top:8px">'+K('Tools',j.total)+K('Ready',j.ready)+K('Need Key',j.needKey)+K('Bot Cmds',j.addedCommands)+'</div>':'')+
            '<div style="margin-top:8px"><button class="g" data-act="api-recheck">Re-check API Now</button></div>')+
      '</div>'+
      '<div class="card"><h3>➕ URL se WhatsApp Command Banayein</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<input id="epName" style="width:160px" placeholder="Command (e.g. joke2)">'+
          '<input id="epUrl" class="sp" placeholder="https://api.example.com/run?q={q}">'+
        '</div>'+
        '<div class="row">'+
          '<input id="epKey" class="sp" placeholder="Optional API Key (header/token)">'+
          '<label class="m"><input id="epPub" type="checkbox" checked> Public</label>'+
          '<button data-act="api-addep">Save Command</button>'+
        '</div><div id="apiMsg" class="msg"></div><pre id="apiOut" style="display:none"></pre>'+
      '</div>'+
      '<div class="card"><h3>🔑 Custom API Key Add Karein</h3>'+
        '<div class="row">'+
          '<input id="akName" style="width:200px" placeholder="KEY_NAME (e.g. GROQ_API_KEY)">'+
          '<input id="akVal" type="password" class="sp" placeholder="Secret Key Value">'+
          '<button data-act="api-addkey">Save Key</button>'+
        '</div>'+
      '</div>'+
      '<div class="card"><h3>⚡ Custom URL Commands ('+(j.endpoints||[]).length+')</h3><div class="tbl-wrap"><table>'+epRows+'</table></div></div>'+
      '<div class="card"><h3>🗝️ Saved API Keys ('+(j.keys||[]).length+')</h3><div class="tbl-wrap"><table>'+keyRows+'</table></div></div>'+
      '<div class="card"><h3>🔎 Bot Env Keys Status (Values Hidden)</h3><div id="ksMsg" class="msg"></div><div class="tbl-wrap"><table><tr><th>Key</th><th>Status</th><th>Test</th></tr>'+envKeyRows+'</table></div></div>';
  },

  async commands(){
    const j=await A('commands');
    CL=j.list||[];
    const cats=[...new Set(CL.map(c=>c.category))].sort();
    const offSet=new Set(j.offCat||[]);
    const failRows=((j.health&&j.health.topFailing)||[]).map(h=>
      '<tr><td><b>.'+E(h.cmd)+'</b> '+(h.autoDisabled?'<span class="pill bad">Auto-Disabled</span>':'')+'<div class="m">'+E(h.lastError||'-')+'</div></td>'+
      '<td>'+E(h.ok)+' ok / '+E(h.fail)+' fail ('+E(h.fails1h)+'/1h)</td>'+
      '<td>'+(h.autoDisabled?'<button class="ok" data-act="cmd-reenable" data-name="'+E(h.cmd)+'">Re-enable</button>':'-')+'</td></tr>'
    ).join('')||'<tr><td colspan="3" class="m">Abhi tak koi failing command record nahi hui.</td></tr>';
    $('#v').innerHTML=
      '<div class="card"><h3>🧩 Commands Control ('+E(CL.length)+')</h3>'+
        '<div class="row"><input id="cq" class="sp" placeholder="Search commands, descriptions or aliases"><select id="healthFilter" aria-label="Filter by health"><option value="">All states</option><option value="🔴">Failed</option><option value="🟡">Configuration needed</option><option value="⚪">Disabled</option><option value="🟢">Completed</option><option value="🔵">Unverified</option></select></div>'+
        '<div class="row" style="margin-top:10px">'+cats.map(c=>'<button class="'+(offSet.has(c)?'r':'g')+'" data-act="cmd-cat" data-cat="'+E(c)+'" data-off="'+(!offSet.has(c))+'">'+E(c)+'</button>').join('')+'</div>'+
        '<p class="m" style="margin-top:8px">Red = poori category non-owners ke liye OFF hai.</p>'+
      '</div>'+
      '<div class="card"><h3>🩺 Command Health (Auto-disable @ 10 fails / 1h)</h3><div id="cmdHealthMsg" class="msg"></div><div class="tbl-wrap"><table><tr><th>Command & Last Error</th><th>Stats</th><th>Action</th></tr>'+failRows+'</table></div></div>'+
      '<div class="card" id="cl"></div>'+
      '<div class="card"><h3>⚠️ Recent Command Errors</h3>'+((j.errs||[]).map(e=>'<div class="m">'+E(new Date(e.t).toLocaleTimeString())+' <b>.'+E(e.cmd)+'</b> '+E(e.msg)+'</div>').join('')||'<span class="m">Koi error nahi hai.</span>')+'</div>';
    renderCmdList();
    $('#cq').oninput=renderCmdList; $('#healthFilter').onchange=renderCmdList;
  },

  async admins(){
    const j=await A('admins');
    const fixed=new Set(j.fixed||[]);
    const admRows=(j.all||[]).map(id=>
      '<tr><td><b>+'+E(id)+'</b> '+(fixed.has(id)?'<span class="pill ok">Primary Owner</span>':'<span class="pill">Admin</span>')+'</td>'+
      '<td>'+(fixed.has(id)?'<span class="m">Locked</span>':'<button class="r" data-act="adm-del" data-phone="'+E(id)+'">Remove</button>')+'</td></tr>'
    ).join('');
    const audRows=(j.audit||[]).map(a=>
      '<tr><td class="m">'+E(dt(a.t))+'</td><td><span class="pill '+(a.ok?'ok':'bad')+'">'+E(a.action)+'</span></td><td>'+E(a.detail)+'</td><td class="m">'+E(a.ip)+'</td></tr>'
    ).join('')||'<tr><td colspan="4" class="m">Abhi koi audit record nahi hai.</td></tr>';
    $('#v').innerHTML=
      '<div class="card"><h3>👑 WhatsApp Admins / Owners</h3>'+
        '<div class="row" style="margin-bottom:8px"><input id="admPh" class="sp" placeholder="Number (923XXXXXXXXX)"><button data-act="adm-add">Add Admin</button></div>'+
        '<div id="admMsg" class="msg"></div><div class="tbl-wrap"><table>'+admRows+'</table></div>'+
      '</div>'+
      '<div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">🧾 Audit Log (Latest 200)</h3>'+
        '<a href="/admin/api/export?type=audit&fmt=csv" class="pill">Export CSV</a> <a href="/admin/api/export?type=audit&fmt=txt" class="pill">Export TXT</a></div>'+
        '<div class="tbl-wrap"><table><tr><th>Time</th><th>Action</th><th>Detail</th><th>IP</th></tr>'+audRows+'</table></div>'+
      '</div>';
  },


  async settings(){
    const [bs, dn] = await Promise.all([A('bot-settings'), A('donate')]);
    const s = bs.settings || {};
    const auto = s.auto || {}, rep = s.reply || {}, anti = s.anti || {}, cust = s.custom || {};
    const d = dn.donate || {};
    const mk = (grp, k, lbl, val) =>
      '<label class="tog-card"><span>'+E(lbl)+'</span><input type="checkbox" class="bs-chk" data-grp="'+E(grp)+'" data-key="'+E(k)+'" '+(val?'checked':'')+'></label>';

    $('#v').innerHTML =
      '<div class="card"><h3>⚙️ Live Bot Feature Switches</h3>'+
        '<p class="m">Toggle changes apply instantly in RAM & persist to <code>database/phase7-settings.json</code>.</p>'+
        '<div class="tog-grid">'+
          mk('auto','autotyping','⌨️ Auto Typing',auto.autotyping)+
          mk('auto','autorecording','🎙️ Auto Recording',auto.autorecording)+
          mk('auto','alwaysonline','🟢 Always Online',auto.alwaysonline)+
          mk('auto','autoread','👀 Auto Read',auto.autoread)+
          mk('auto','autoreact','❤️ Auto React',auto.autoreact)+
          mk('auto','statusview','👁️ Status View',auto.statusview)+
          mk('reply','statuslike','💚 Status Like',rep.statuslike)+
          mk('reply','mentionreply','💬 Mention Reply',rep.mentionreply)+
          mk('reply','autoreply','🤖 Auto Reply',rep.autoreply)+
          mk('custom','didyoumean','❓ Did-You-Mean',cust.didyoumean!==false)+
          mk('custom','errorreport','⚠️ Error Report to Owner',cust.errorreport)+
          mk('custom','sessionBackupAuto','📦 Daily Session Backup',cust.sessionBackupAuto)+
          mk('auto','autobio','🧬 Auto Bio Uptime',auto.autobio)+
          mk('auto','autosticker','🎨 Auto Sticker',auto.autosticker)+
          mk('anti','antipm','🚫 Anti-PM (Block Strangers)',anti.antipm)+
          mk('anti','antibug','🦠 Global Anti-Bug / Virtex',anti.antibug)+
          mk('anti','antiedit','✏️ Global Anti-Edit',anti.antiedit)+
          mk('custom','antibanmode','🛡️ Anti-Ban Paced Mode',cust.antibanmode)+
          mk('custom','sessionBackupCloud','☁️ Cloud Backup to Owner WA',cust.sessionBackupCloud!==false)+
        '</div>'+
        '<div class="row" style="margin-top:10px">'+
          '<select id="bsStyle" style="width:180px"><option value="tree" '+(bs.menuStyle!=='classic'?'selected':'')+'>Menu · 34 characters</option><option value="classic" '+(bs.menuStyle==='classic'?'selected':'')+'>Menu · 29 characters</option></select>'+
          '<select id="bsAntiCall" style="width:185px"><option value="off" '+(bs.anticallMode==='off'?'selected':'')+'>📵 Anti-Call: OFF</option><option value="reject" '+(bs.anticallMode==='reject'?'selected':'')+'>📵 Anti-Call: REJECT</option><option value="block" '+(bs.anticallMode==='block'?'selected':'')+'>📵 Anti-Call: BLOCK</option></select>'+
          '<input id="bsSticker" class="sp" placeholder="Sticker Pack Name" value="'+E(cust.stickername||'Abdul MD')+'">'+
          '<input id="bsStatusEmoji" style="width:130px" placeholder="Status Emoji" value="'+E(cust.statusemoji||'💚')+'">'+
          '<button data-act="bs-save">💾 Save Bot Settings</button>'+
        '</div>'+
        '<div id="bsMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>💳 Donate Manager (<code>database/donate.json</code>)</h3>'+
        '<p class="m">Pakistani mobile format: <code>03XXXXXXXXX</code> or <code>+923XXXXXXXXX</code>. Displayed by <code>.donate</code>.</p>'+
        '<div class="row" style="margin:8px 0"><input id="dnJcNum" class="sp" placeholder="JazzCash Number (03XXXXXXXXX)" value="'+E(d.jazzcash?.number||'')+'"><input id="dnJcName" class="sp" placeholder="JazzCash Account Name" value="'+E(d.jazzcash?.name||'')+'"></div>'+
        '<div class="row" style="margin:8px 0"><input id="dnEpNum" class="sp" placeholder="Easypaisa Number (03XXXXXXXXX)" value="'+E(d.easypaisa?.number||'')+'"><input id="dnEpName" class="sp" placeholder="Easypaisa Account Name" value="'+E(d.easypaisa?.name||'')+'"></div>'+
        '<div class="row" style="margin:8px 0"><input id="dnBkName" style="width:170px" placeholder="Bank Name" value="'+E(d.bank?.bankName||'')+'"><input id="dnBkAcc" class="sp" placeholder="Account Number / IBAN" value="'+E(d.bank?.account||'')+'"><input id="dnBkHolder" style="width:180px" placeholder="Account Holder" value="'+E(d.bank?.name||'')+'"></div>'+
        '<textarea id="dnNote" placeholder="Thank-you note shown below donation details...">'+E(d.note||'')+'</textarea>'+
        '<div class="row" style="margin-top:10px"><button data-act="dn-save">💾 Save Donation Details</button><button class="r" data-act="dn-clear">🗑️ Clear All</button></div>'+
        '<div id="dnMsg" class="msg"></div>'+
      '</div>';
  },

  async system(){
    const [an, lg] = await Promise.all([A('analytics'), A('logs')]);
    const topRows=(an.topCommands||[]).map((c,i)=>
      '<tr><td>#'+(i+1)+'</td><td><b>.'+E(c.cmd)+'</b></td><td>'+E(c.count)+'</td></tr>'
    ).join('')||'<tr><td colspan="3" class="m">Abhi koi command stats nahi hain.</td></tr>';
    $('#v').innerHTML=
      '<div class="g2">'+
        K('Node.js', an.node||'-')+K('Uptime', up(an.uptime))+
        K('RAM / Heap', an.memMB+' / '+an.heapMB+' MB')+K('DB Users / Banned', (an.totalUsers||0)+' / '+(an.bannedUsers||0))+
      '</div>'+
      '<div class="card"><h3>📦 Backup, Restore, Exports & Restart</h3>'+
        '<div class="row" style="margin-bottom:10px">'+
          '<a href="/admin/api/backup"><button class="ok" type="button">Download Backup JSON</button></a>'+
          '<a href="/admin/api/export?type=pairs&fmt=csv"><button class="g" type="button">Pairs CSV</button></a>'+
          '<a href="/admin/api/export?type=pairs&fmt=txt"><button class="g" type="button">Pairs TXT</button></a>'+
          '<a href="/admin/api/export?type=users&fmt=csv"><button class="g" type="button">Users CSV</button></a>'+
          '<a href="/admin/api/export?type=logs&fmt=txt"><button class="g" type="button">Logs TXT</button></a>'+
          '<button class="r" data-act="sys-restart">Restart Bot (Password Required)</button>'+
        '</div>'+
        '<div class="subbox"><div class="row"><input type="file" id="bkFile" accept=".json,application/json" class="sp"><button class="r" data-act="bk-restore">Restore Backup (Confirm)</button></div><p class="m" style="margin:6px 0 0">Sirf valid Abdul_MD_Backup_*.json upload karein.</p></div>'+
        '<div id="sysMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">📜 Live & Error Logs</h3>'+
        '<button class="g" data-act="logs-load" data-err="0">All Logs</button>'+
        '<button class="g" data-act="logs-load" data-err="1">Errors Only</button>'+
        '<button class="ok" data-act="logs-stream" id="sseBtn">🔴 Live Stream: OFF</button><button class="r" data-act="logs-clear">Clear</button></div>'+
        '<pre id="logPre">'+((lg.lines||[]).map(l=>E(l.t+' ['+l.level+'] '+l.line)).join('\\n')||'Koi log line nahi hai.')+'</pre>'+
      '</div>'+
      '<div class="card"><h3>📊 Top Commands Analytics</h3><div class="tbl-wrap"><table><tr><th>#</th><th>Command</th><th>Uses</th></tr>'+topRows+'</table></div></div>';
  },

  async env(){
    const j=await A('env');
    const rows=(j.vars||[]).map(v=>
      '<tr><td><b>'+E(v.name)+'</b></td><td class="m"><code>'+E(v.shown)+'</code></td><td><button class="r" data-act="env-del" data-name="'+E(v.name)+'">Delete</button></td></tr>'
    ).join('')||'<tr><td colspan="3" class="m">Koi custom .env variable saved nahi hai.</td></tr>';
    $('#v').innerHTML=
      '<div class="card"><h3>🔐 .env Variables (Secrets Masked · Password Required)</h3>'+
        '<p class="m">Secret values kabhi poori show nahi hotin. Add/Edit/Delete ke liye admin password dubara manga jayega.</p>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<input id="evName" style="width:200px" placeholder="VAR_NAME">'+
          '<input id="evVal" type="password" class="sp" placeholder="Value">'+
          '<button data-act="env-add">Save Variable</button>'+
        '</div>'+
        '<textarea id="evRaw" placeholder="Ya multiple lines paste karein:&#10;KEY1=value1&#10;KEY2=value2"></textarea>'+
        '<div class="row" style="margin-top:8px"><button class="g" data-act="env-paste">Save Pasted Lines</button></div>'+
        '<div id="envMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>Saved .env Overrides ('+(j.vars||[]).length+')</h3><div class="tbl-wrap"><table><tr><th>Name</th><th>Masked Value</th><th>Action</th></tr>'+rows+'</table></div></div>';
  },

  async alerts(){
    const j=await A('alerts');
    const cfg=j.alertCfg||{};
    const tks=(j.tickets||[]).map(t=>
      '<div class="subbox">'+
        '<div class="row"><b class="sp">🎫 '+E(t.id)+' — '+E(t.subject)+'</b><span class="pill '+(t.status==='open'?'w':'ok')+'">'+E(t.status)+'</span></div>'+
        '<div class="m">'+E(dt(t.t))+(t.phone?' · +'+E(t.phone):'')+'</div>'+
        '<div style="margin:6px 0">'+E(t.message)+'</div>'+
        ((t.replies||[]).map(r=>'<div class="m">↳ '+E(dt(r.t))+': '+E(r.text)+(r.waSent?' (WA Sent)':'')+'</div>').join(''))+
        '<div class="row" style="margin-top:8px">'+
          '<button class="g" data-act="tk-reply" data-id="'+E(t.id)+'" data-phone="'+E(t.phone||'')+'">Reply</button>'+
          '<button class="g" data-act="tk-status" data-id="'+E(t.id)+'" data-val="'+(t.status==='open'?'resolved':'open')+'">'+(t.status==='open'?'Resolve':'Reopen')+'</button>'+
          '<button class="r" data-act="tk-del" data-id="'+E(t.id)+'">Delete</button>'+
        '</div>'+
      '</div>'
    ).join('')||'<div class="m">Koi support ticket nahi hai.</div>';

    const alRows=(j.alerts||[]).map(a=>
      '<tr><td><span class="pill '+(a.read?'':'ok')+'">'+E(a.kind)+'</span> <b>'+E(a.title)+'</b><div class="m">'+E(a.message)+' · '+E(dt(a.t))+'</div></td></tr>'
    ).join('')||'<tr><td class="m">Koi alert nahi hai.</td></tr>';

    $('#v').innerHTML=
      '<div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">🔔 Alerts & Pair Notifications</h3>'+
        '<button class="g" data-act="al-read">Mark All Read</button><button class="r" data-act="al-clear">Clear</button></div>'+
        '<div class="row" style="margin-bottom:10px">'+
          ['newPair','verified','disconnect','tickets'].map(k=>'<label class="m"><input type="checkbox" data-act="al-cfg" data-key="'+E(k)+'" '+(cfg[k]?'checked':'')+'> '+E(k)+'</label>').join(' ')+
        '</div><div class="tbl-wrap"><table>'+alRows+'</table></div>'+
      '</div>'+
      '<div class="card"><h3>🎫 Support Tickets</h3>'+
        '<div class="row" style="margin-bottom:8px"><input id="tkPh" style="width:170px" placeholder="Phone (optional)"><input id="tkSub" class="sp" placeholder="Ticket Subject"></div>'+
        '<textarea id="tkBody" placeholder="Ticket details likhein..."></textarea>'+
        '<div class="row" style="margin:8px 0"><button data-act="tk-add">Create Ticket</button></div>'+
        '<div id="alMsg" class="msg"></div>'+tks+
      '</div>';
  },

  async security(){
    $('#v').innerHTML=
      '<div class="card"><h3>🛡️ Admin Password & Session Security</h3>'+
        '<p class="m">Strong password rule: kam az kam 10 characters, uppercase + lowercase + number ya symbol. Password change hone par sab sessions expire ho jate hain.</p>'+
        '<div class="row" style="margin-top:10px">'+
          '<input id="p1" type="password" class="sp" placeholder="Mojooda Password">'+
          '<input id="p2" type="password" class="sp" placeholder="Naya Mazboot Password (10+)">'+
          '<button data-act="pw-change">Save Password</button>'+
        '</div><div id="pm" class="msg"></div>'+
        '<div class="subbox m" style="margin-top:12px">'+
          '• Session Lifetime: 2 Hours (HttpOnly, SameSite=Strict cookie)<br>'+
          '• Brute-force Lockout: 5 ghalat attempts par 15-minute IP lock<br>'+
          '• CSRF Protection: Per-session token + Same-Origin validation<br>'+
          '• Re-Authentication + Audit Log: .env Edit & Bot Restart (GitHub Deploy Mode)'+
        '</div>'+
      '</div>';
  }
};

function renderCmdList(){
  const q=($('#cq')?.value||'').toLowerCase();
  const status=$('#healthFilter')?.value;
  const list=[];
  for(const c of CL){
    if(status && c.status!==status) continue;
    if(!q||c.name.includes(q)||c.category.includes(q)||c.desc.toLowerCase().includes(q)||c.aliases.some(n=>n.includes(q))) list.push(c);
    if(list.length===100) break;
  }
  $('#cl').innerHTML='<div class="tbl-wrap"><table>'+list.map(c=>
    '<tr><td>'+E(c.status)+' <b>.'+E(c.name)+'</b> <span class="m">'+E(c.category)+' · '+E(c.uses)+' uses<br>'+E(c.aliases.join(' · '))+'<br>'+E(c.desc)+(c.example?'<br><code>.'+E(c.name)+' '+E(c.example)+'</code>':'')+'</span></td>'+
    '<td><input type="checkbox" data-act="cmd-tog" data-name="'+E(c.name)+'" '+(c.off?'':'checked')+'></td></tr>'
  ).join('')+'</table></div><p class="m">Top 100 show ho rahe hain. Tick = enabled.</p>';
}

$('#tb').addEventListener('click', e=>{
  const b=e.target.closest('button[data-tab]');
  if(!b) return;
  tab=b.dataset.tab;
  renderTabs();
  loadTab();
});

$('#v').addEventListener('change', async e=>{
  const el=e.target;
  const act=el.dataset?.act;
  if(act==='cmd-tog'){
    await A('commands/toggle',{name:el.dataset.name, off:!el.checked});
  }else if(act==='al-cfg'){
    await A('alerts/action',{action:'toggle_cfg', key:el.dataset.key, enabled:el.checked});
  }else if(act==='ib-sess'){
    inboxSession = el.value || 'main';
    inboxChat = '';
    return V.inbox();
  }
});

$('#v').addEventListener('click', async e=>{
  const b=e.target.closest('[data-act]');
  if(!b || b.tagName==='INPUT') return;
  const act=b.dataset.act;
  try{
    if(act==='copy-code'){
      const txt=b.dataset.code||'';
      if(txt && navigator.clipboard){ navigator.clipboard.writeText(txt).then(()=>{ b.title='Copied!'; }); }
      return;
    }
    if(act==='tog-pubpair'){ await A('public-pairing',{enabled:b.dataset.val==='true'}); return V.overview(); }
    if(act==='tog-maint'){ await A('maint',{enabled:b.dataset.val==='true', reason:$('#mr')?.value||''}); return V.overview(); }
    if(act==='main-pair'){
      const mode=b.dataset.mode;
      $('#mpOut').innerHTML='<div class="m">Request bhej rahe hain...</div>';
      const j=await A('pairing/main',{phone:$('#mpPhone').value, mode});
      if(!j.ok) return $('#mpOut').innerHTML='<div class="msg err" style="display:block">'+E(j.error||'Fail')+'</div>';
      $('#mpOut').innerHTML='<div class="subbox">'+(j.code?'<div class="codebig" data-act="copy-code" data-code="'+E(j.code)+'" title="Click to copy">'+E(j.code)+'</div>':'')+(j.qrDataUrl?'<img class="qr" src="'+E(j.qrDataUrl)+'" alt="QR">':'')+'<div class="m">'+(j.alreadyLinked?'Main bot pehle se connected hai!':'WhatsApp Linked Devices mein connect karein (code par click kar ke copy karein).')+'</div></div>';
    }
    if(act==='user-pair'){
      const mode=b.dataset.mode;
      $('#upOut').innerHTML='<div class="m">Pairing start ho rahi hai...</div>';
      const j=await A('pairing/user',{phone:$('#upPhone').value, serverId:$('#upSrv').value, mode});
      if(!j.ok) return $('#upOut').innerHTML='<div class="msg err" style="display:block">'+E(j.error||'Fail')+'</div>';
      $('#upOut').innerHTML='<div class="subbox">'+(j.code?'<div class="codebig" data-act="copy-code" data-code="'+E(j.code)+'" title="Click to copy">'+E(j.code)+'</div>':'')+(j.qrDataUrl?'<img class="qr" src="'+E(j.qrDataUrl)+'" alt="QR">':'')+'<div class="m">Server: '+E(j.serverName||j.serverId||'-')+'</div></div>';
    }
    if(act==='sb-restart'){
      const j=await A('subbots/action',{phone:b.dataset.phone, action:'restart'});
      alert(j.ok?'Sub-bot restart ho raha hai.':'Restart fail.');
      return V.pairing();
    }
    if(act==='sb-restart-all'){
      if(!confirm('Sab sub-bots restart karein?')) return;
      const j=await A('subbots/action',{action:'restart_all'});
      alert('Restarted: '+(j.count||0));
      return V.pairing();
    }
    if(act==='sb-unpair'){
      if(!confirm('+'+b.dataset.phone+' ko unpair karein?')) return;
      await A('subbots/action',{phone:b.dataset.phone, action:'unpair'});
      return V.pairing();
    }
    if(act==='sb-expiry'){
      const d=prompt('Kitne din baad expire ho? (0 = kabhi nahi):','30');
      if(d===null) return;
      await A('subbots/action',{phone:b.dataset.phone, action:'expiry', days:d});
      return V.pairing();
    }
    if(act==='v-toggle'){ await A('verify',{action:'toggle', enabled:b.dataset.val==='true'}); return V.pairing(); }
    if(act==='v-verify' || act==='v-unverify'){ await A('verify',{action:act==='v-verify'?'verify':'unverify', phone:b.dataset.phone}); return V.pairing(); }
    if(act==='v-verify-input' || act==='v-unverify-input'){
      const j=await A('verify',{action:act==='v-verify-input'?'verify':'unverify', phone:$('#vPhone').value});
      toast('#vMsg', j.ok?'Updated!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.pairing();
    }
    if(act==='fj-toggle'){ await A('forcejoin',{action:'toggle', enabled:b.dataset.val==='true'}); return V.pairing(); }
    if(act==='fj-addch'){ const j=await A('forcejoin',{action:'add_channel', url:$('#fjCh').value}); toast('#fjMsg',j.ok?'Channel add ho gaya!':(j.error||'Fail'),!j.ok); if(j.ok) V.pairing(); }
    if(act==='fj-delch'){ await A('forcejoin',{action:'del_channel', index:Number(b.dataset.idx)}); return V.pairing(); }
    if(act==='fj-addgc'){ const j=await A('forcejoin',{action:'add_group', url:$('#fjGc').value}); toast('#fjMsg',j.ok?'Group add ho gaya!':(j.error||'Fail'),!j.ok); if(j.ok) V.pairing(); }
    if(act==='fj-delgc'){ await A('forcejoin',{action:'del_group', index:Number(b.dataset.idx)}); return V.pairing(); }

    if(act==='srv-add'){
      const j=await A('servers',{action:'add', name:$('#sn').value, maxSlots:$('#ss').value, region:$('#sr').value});
      toast('#srvMsg', j.ok?'Server add ho gaya!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.servers();
    }
    if(act==='srv-edit'){
      const name=prompt('Server Name:', b.dataset.name); if(name===null) return;
      const slots=prompt('Max Slots (0-50):', b.dataset.slots); if(slots===null) return;
      const region=prompt('Region:', b.dataset.region); if(region===null) return;
      await A('servers',{action:'edit', id:Number(b.dataset.id), name, maxSlots:slots, region});
      return V.servers();
    }
    if(act==='srv-toggle'){ await A('servers',{action:'edit', id:Number(b.dataset.id), enabled:b.dataset.val==='true'}); return V.servers(); }
    if(act==='srv-health'){ await A('servers',{action:'reset_health', id:Number(b.dataset.id)}); return V.servers(); }
    if(act==='srv-del'){ if(!confirm('Server #'+b.dataset.id+' delete karein?')) return; await A('servers',{action:'delete', id:Number(b.dataset.id)}); return V.servers(); }

    if(act==='u-search'){
      const j=await A('users/search?q='+encodeURIComponent($('#uq').value));
      if(!j.ok) return $('#uDossier').innerHTML='<div class="msg err" style="display:block">'+E(j.error||'Not found')+'</div>';
      const u=j.user;
      $('#uDossier').innerHTML='<div class="subbox">'+
        '<b>+'+E(u.phone)+'</b> '+(u.banned?'<span class="pill bad">Banned</span>':'<span class="pill ok">Active</span>')+' '+
        (u.verified?'<span class="pill ok">Verified</span>':'<span class="pill w">Unverified</span>')+
        '<div class="m" style="margin-top:6px">Premium: <b>'+E(u.premium||'Free')+'</b> · Limit: <b>'+E(u.limit)+'</b> · Level: <b>'+E(u.level)+'</b> · Commands: <b>'+E(u.commandsUsed)+'</b><br>'+
        'Session: <b>'+(u.session?E(u.session.serverName+' ('+u.session.status+')'):'Not paired')+'</b> · Ref: '+E(u.refCode)+' ('+E(u.refValid)+' valid)</div></div>';
    }
    if(act==='ua-ban'){ const j=await A('users/action',{action:'ban', phone:$('#uaPh').value, reason:$('#uaVal').value}); toast('#uMsg',j.ok?'User ban ho gaya.':'Fail: '+(j.error||''),!j.ok); if(j.ok) V.users(); }
    if(act==='ua-unban' || act==='u-unban'){ const j=await A('users/action',{action:'unban', phone:b.dataset.phone||$('#uaPh').value}); toast('#uMsg',j.ok?'User unban ho gaya.':'Fail',!j.ok); if(j.ok) V.users(); }
    if(act==='renew30' && confirm('Extend +'+b.dataset.phone+' by 30 days?')){
      b.disabled=true;
      try {
        const j=await A('users/action',{action:'prem_add',phone:b.dataset.phone,days:30});
        if(j.ok) return V.users();
        toast('#uMsg',j.error,true);
      } finally { b.disabled=false; }
    }
    if(act==='ua-prem'){ const j=await A('users/action',{action:'prem_add', phone:$('#uaPh').value, days:$('#uaVal').value||30}); toast('#uMsg',j.ok?'Premium add ho gaya.':'Fail: '+(j.error||''),!j.ok); if(j.ok) V.users(); }
    if(act==='ua-rmprem' || act==='u-rmprem'){ const j=await A('users/action',{action:'prem_remove', phone:b.dataset.phone||$('#uaPh').value}); toast('#uMsg',j.ok?'Premium remove ho gaya.':'Fail',!j.ok); if(j.ok) V.users(); }
    if(act==='ua-limit'){ const j=await A('users/action',{action:'set_limit', phone:$('#uaPh').value, limit:$('#uaVal').value}); toast('#uMsg',j.ok?'Limit update ho gayi.':'Fail: '+(j.error||''),!j.ok); }
    if(act==='u-premsweep'){ const j=await A('users/action',{action:'prem_sweep'}); toast('#uMsg','Expired removed: '+(j.removed||0),false); V.users(); }
    if(act==='promo-add'){ const j=await A('users/action',{action:'promo_create', code:$('#pcCode').value, days:$('#pcDays').value, maxUses:$('#pcMax').value}); toast('#uMsg',j.ok?'Code ban gaya: '+j.entry.code:(j.error||'Fail'),!j.ok); if(j.ok) V.users(); }
    if(act==='promo-del'){ await A('users/action',{action:'promo_delete', code:b.dataset.code}); return V.users(); }

    if(act==='wa-send'){
      const j=await A('messaging/send',{phone:$('#waTo').value, text:$('#waTxt').value});
      toast('#waMsg', j.ok?'Message bhej diya gaya (+'+j.phone+')!':(j.error||'Fail'), !j.ok);
    }
    if(act==='bc-preview'){
      const j=await A('messaging/broadcast/preview',{text:$('#bcTxt').value});
      if(!j.ok) return toast('#bcMsg', j.error||'Fail', true);
      pendingBcToken=j.token;
      $('#bcBox').innerHTML='<div class="subbox"><b>Confirm Broadcast ('+E(j.recipients)+' connected sub-bots):</b><pre>'+E(j.preview)+'</pre>'+
        '<div class="row"><button class="r" data-act="bc-confirm">Step 2: Confirm & Send</button><button class="g" data-act="bc-cancel">Cancel</button></div></div>';
    }
    if(act==='bc-cancel'){ pendingBcToken=''; $('#bcBox').innerHTML=''; }
    if(act==='bc-confirm'){
      const j=await A('messaging/broadcast/confirm',{token:pendingBcToken});
      pendingBcToken=''; $('#bcBox').innerHTML='';
      toast('#bcMsg', j.ok?'Broadcast complete: '+j.sent+'/'+j.total+' sub-bots ko gaya!':(j.error||'Fail'), !j.ok);
    }

    if(act==='br-save'){
      const file=$('#brSong').files[0];
      if(file && file.size>8388608)return toast('#brMsg','Max 8 MB MP3',true);
      const songBase64=file?await new Promise(resolve=>{
        const reader=new FileReader(); reader.onload=()=>resolve(reader.result);reader.onerror=()=>resolve('');reader.readAsDataURL(file);
      }):'';
      if(file&&!songBase64)return toast('#brMsg','MP3 read failed',true);
      const j=await A('branding',{
        songBase64,
        botname:$('#brBot').value,
        ownername:$('#brOwn').value,
        ownernumber:$('#brNum').value,
        bio:$('#brBio').value,
        footer:$('#brFoot').value,
        stickername:$('#brStick').value,
        menuPromo:$('#brPromo').value,
        menuAudio:$('#brMusic').value,
        menuWithAudio:!!$('#brAudioOn').checked
      });
      if(j.ok && songBase64){ $('#brSong').value=''; $('#brMusic').value='uploaded:menu.mp3'; $('#brAudioOn').checked=true; }
      if(j.ok && j.branding && j.branding.botname && $('#admBrandH1')) $('#admBrandH1').textContent = j.branding.botname + ' Admin Panel';
      toast('#brMsg', j.ok?'Branding save aur Website + Bot + Sub-Bots par live sync ho gayi!':(j.error||'Fail'), !j.ok);
    }

    if(act==='api-recheck'){ await A('api?force=1'); return V.apis(); }
    if(act==='api-addep'){
      const j=await A('apis/action',{action:'add_endpoint', name:$('#epName').value, url:$('#epUrl').value, key:$('#epKey').value, public:$('#epPub').checked});
      toast('#apiMsg', j.ok?'Command .'+j.name+' ban gayi!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.apis();
    }
    if(act==='api-addkey'){
      const j=await A('apis/action',{action:'add_key', name:$('#akName').value, value:$('#akVal').value});
      toast('#apiMsg', j.ok?'Key '+j.name+' save ho gayi!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.apis();
    }
    if(act==='api-pub'){ await A('apis/action',{action:'toggle_public', name:b.dataset.name, public:b.dataset.val==='true'}); return V.apis(); }
    if(act==='api-del'){ if(!confirm(b.dataset.name+' delete karein?')) return; await A('apis/action',{action:'delete', name:b.dataset.name}); return V.apis(); }
    if(act==='api-test'){
      const q=prompt('Test query (optional):','hello'); if(q===null) return;
      const j=await A('apis/action',{action:'test', name:b.dataset.name, query:q});
      const pre=$('#apiOut'); pre.style.display=''; pre.textContent=j.ok?(j.preview||'OK'):('Error: '+(j.error||'Fail'));
    }

    if(act==='cmd-cat'){ await A('commands/toggle',{category:b.dataset.cat, off:b.dataset.off==='true'}); return V.commands(); }
    if(act==='cmd-reenable'){
      const j=await A('commands/enable',{name:b.dataset.name});
      toast('#cmdHealthMsg', j.ok?'.'+b.dataset.name+' re-enable ho gayi!':(j.error||'Fail'), !j.ok);
      if(j.ok) return V.commands();
    }
    if(act==='ks-test'){
      toast('#ksMsg', 'Testing '+b.dataset.name+'...', false);
      const j=await A('keystatus/test',{name:b.dataset.name});
      toast('#ksMsg', b.dataset.name+': '+(j.ok?'OK ('+(j.ms||0)+'ms) - '+(j.detail||''):(j.error||j.detail||'Failed')), !j.ok);
    }
    if(act==='ch-toggles'){
      const j=await A('channel/action',{action:'toggles', showMenuButton:!!$('#chMenuBtn')?.checked, showForwardLabel:!!$('#chFwdLbl')?.checked, forwardScope:$('#chScope')?.value||'menu'});
      toast('#chTogMsg', j.ok?'Channel toggles save ho gaye!':(j.error||'Fail'), !j.ok);
    }
    if(act==='ch-resolve'){
      const j=await A('channel/action',{action:'resolve_link', link:$('#chLink').value});
      if(j.ok){ $('#chJid').value=j.jid||''; if(!$('#chName').value && j.name) $('#chName').value=j.name; toast('#chMsg','JID mil gaya: '+j.jid,false); }
      else toast('#chMsg', j.error||'JID resolve fail', true);
    }
    if(act==='ch-save'){
      const id=$('#chEditId').value;
      const j=await A('channel/action',{action:id?'edit':'add', id, name:$('#chName').value, link:$('#chLink').value, jid:$('#chJid').value});
      toast('#chMsg', j.ok?'Channel save ho gaya!':(j.error||'Fail'), !j.ok);
      if(j.ok) return V.channel();
    }
    if(act==='ch-edit'){
      $('#chEditId').value=b.dataset.id||''; $('#chName').value=b.dataset.name||''; $('#chLink').value=b.dataset.link||''; $('#chJid').value=b.dataset.jid||'';
      $('#chFormTitle').textContent='✏️ Edit Channel';
    }
    if(act==='ch-clear'){ $('#chEditId').value=''; $('#chName').value=''; $('#chLink').value=''; $('#chJid').value=''; $('#chFormTitle').textContent='➕ Add / Edit Channel'; }
    if(act==='ch-def'){ await A('channel/action',{action:'default', id:b.dataset.id}); return V.channel(); }
    if(act==='ch-del'){
      if(!confirm('Channel "'+b.dataset.name+'" delete karein?')) return;
      await A('channel/action',{action:'delete', id:b.dataset.id});
      return V.channel();
    }
    if(act==='bk-restore'){
      const f=$('#bkFile')?.files?.[0];
      if(!f) return toast('#sysMsg','Pehle backup JSON file select karein.',true);
      if(!confirm('Restore karne se mojooda database files overwrite ho jayengi. Continue karein?')) return;
      const txt=await f.text();
      let bundle=null;
      try{ bundle=JSON.parse(txt); }catch{ return toast('#sysMsg','Invalid JSON file.',true); }
      const pw=await askConfirmPassword('Backup Restore Confirm Karein','Restore karne ke liye apna Admin Password dobara darj karein.');
      if(!pw) return;
      const j=await A('backup/restore',{bundle, confirmPassword:pw});
      toast('#sysMsg', j.ok?'Restored: '+(j.restored||[]).join(', '):(j.error||'Restore fail'), !j.ok);
    }

    if(act==='adm-add'){ const j=await A('admins/action',{action:'add', phone:$('#admPh').value}); toast('#admMsg',j.ok?'Admin add ho gaya!':(j.error||'Fail'),!j.ok); if(j.ok) V.admins(); }
    if(act==='adm-del'){ if(!confirm('Admin +'+b.dataset.phone+' remove karein?')) return; await A('admins/action',{action:'remove', phone:b.dataset.phone}); return V.admins(); }

    if(act==='logs-load'){ const j=await A('logs?err='+b.dataset.err); $('#logPre').textContent=(j.lines||[]).map(l=>l.t+' ['+l.level+'] '+l.line).join('\\n')||'Koi log nahi mila.'; }

    if(act==='bs-save'){
      const payload = { auto:{}, reply:{}, anti:{}, anticallMode:$('#bsAntiCall')?$('#bsAntiCall').value:'off', custom:{ menuStyle:$('#bsStyle').value, stickername:$('#bsSticker').value.trim(), statusemoji:$('#bsStatusEmoji').value.trim()||'💚' } };
      $$('.bs-chk').forEach(c=>{ payload[c.dataset.grp][c.dataset.key] = !!c.checked; });
      const j = await A('bot-settings/save', payload);
      return toast('#bsMsg', j.ok ? 'Bot settings saved live!' : (j.error||'Failed'), !j.ok);
    }
    if(act==='dn-save'){
      const payload = {
        jazzcash: { number: $('#dnJcNum').value.trim(), name: $('#dnJcName').value.trim() },
        easypaisa: { number: $('#dnEpNum').value.trim(), name: $('#dnEpName').value.trim() },
        bank: { bankName: $('#dnBkName').value.trim(), account: $('#dnBkAcc').value.trim(), name: $('#dnBkHolder').value.trim() },
        note: $('#dnNote').value.trim()
      };
      const j = await A('donate/save', payload);
      return toast('#dnMsg', j.ok ? 'Donation details saved!' : (j.error||'Failed'), !j.ok);
    }
    if(act==='dn-clear'){
      if(!confirm('Clear ALL saved donation details?')) return;
      const j = await A('donate/save', { clear:true });
      toast('#dnMsg', j.ok ? 'Cleared!' : (j.error||'Failed'), !j.ok);
      if(j.ok) return V.settings();
    }
    if(act==='logs-stream'){
      if(window.__logSSE){
        window.__logSSE.close(); window.__logSSE=null;
        const b=$('#sseBtn'); if(b){ b.textContent='🔴 Live Stream: OFF'; b.className='ok'; }
        return;
      }
      const es = new EventSource('/admin/api/logs/stream');
      window.__logSSE = es;
      const b=$('#sseBtn'); if(b){ b.textContent='🟢 Live Stream: ON'; b.className='g'; }
      es.onmessage = (ev)=>{
        try{
          const d = JSON.parse(ev.data||'{}');
          const pre = $('#logPre');
          if(pre && Array.isArray(d.lines)) pre.textContent = d.lines.map(l=>l.t+' ['+l.level+'] '+l.line).join('\\n') || 'Waiting for logs...';
        }catch{}
      };
      es.onerror = ()=>{ try{ es.close(); }catch{} window.__logSSE=null; const b2=$('#sseBtn'); if(b2) b2.textContent='🔴 Live Stream: OFF'; };
      return;
    }

    if(act==='logs-clear'){ await A('logs/clear',{},'POST'); $('#logPre').textContent='Logs clear ho gaye.'; }
    if(act==='sys-restart'){
      const pw=await askConfirmPassword('Bot Restart Confirm Karein','Restart karne ke liye apna Admin Password dobara darj karein.');
      if(!pw) return;
      const j=await A('system/restart',{confirmPassword:pw});
      toast('#sysMsg', j.ok?(j.message||'Restarting...'):(j.error||'Fail'), !j.ok);
    }

    if(act==='env-add' || act==='env-paste'){
      const payload = act==='env-add' ? {name:$('#evName').value, value:$('#evVal').value} : {rawText:$('#evRaw').value};
      const pw=await askConfirmPassword('.env Edit Confirm Karein','.env change karne ke liye Admin Password dobara darj karein.');
      if(!pw) return;
      const j=await A('env/set',{...payload, confirmPassword:pw});
      toast('#envMsg', j.ok?'Saved: '+(j.updated||[]).join(', '):(j.error||'Fail'), !j.ok);
      if(j.ok) V.env();
    }
    if(act==='env-del'){
      const pw=await askConfirmPassword('.env Delete Confirm Karein', b.dataset.name+' delete karne ke liye Admin Password dobara darj karein.');
      if(!pw) return;
      const j=await A('env/delete',{name:b.dataset.name, confirmPassword:pw});
      toast('#envMsg', j.ok?'Variable delete ho gaya.':'Fail: '+(j.error||''), !j.ok);
      if(j.ok) V.env();
    }

    if(act==='al-read'){ await A('alerts/action',{action:'mark_read'}); unreadCount=0; renderTabs(); return V.alerts(); }
    if(act==='al-clear'){ if(!confirm('Sab alerts clear karein?')) return; await A('alerts/action',{action:'clear_alerts'}); unreadCount=0; renderTabs(); return V.alerts(); }
    if(act==='tk-add'){
      const j=await A('alerts/action',{action:'ticket_create', phone:$('#tkPh').value, subject:$('#tkSub').value, message:$('#tkBody').value});
      toast('#alMsg', j.ok?'Ticket create ho gaya!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.alerts();
    }
    if(act==='tk-reply'){
      const txt=prompt('Ticket '+b.dataset.id+' ka jawab likhein:'); if(!txt) return;
      const sendWa=b.dataset.phone ? confirm('Kya ye reply user ke WhatsApp (+'+b.dataset.phone+') par bhi bhejein?') : false;
      const j=await A('alerts/action',{action:'ticket_reply', id:b.dataset.id, text:txt, sendWa});
      toast('#alMsg', j.ok?(j.waSent?'Reply save aur WhatsApp par bhej diya!':'Reply save ho gaya.'):(j.error||'Fail'), !j.ok);
      if(j.ok) V.alerts();
    }
    if(act==='tk-status'){ await A('alerts/action',{action:'ticket_status', id:b.dataset.id, status:b.dataset.val}); return V.alerts(); }
    if(act==='tk-del'){ if(!confirm('Ticket '+b.dataset.id+' delete karein?')) return; await A('alerts/action',{action:'ticket_delete', id:b.dataset.id}); return V.alerts(); }

    if(act==='ib-refresh'){ return V.inbox(); }
    if(act==='ib-open'){ inboxChat = b.dataset.jid || ''; return V.inbox(); }
    if(act==='ib-send'){
      const txt = ($('#ibReply')?.value || '').trim();
      if(!txt) return toast('#ibMsg', 'Reply text likhein.', true);
      const j = await A('inbox/reply', { session: inboxSession, chat: inboxChat, text: txt });
      if(!j.ok) return toast('#ibMsg', j.error || 'Reply fail', true);
      $('#ibReply').value = '';
      return V.inbox();
    }
    if(act==='wd-check'){
      const j = await A('watchdog/check', {});
      toast('#wdMsg', j.ok ? 'Health check mukammal!' : (j.error||'Fail'), !j.ok);
      if(j.ok) return V.watchdog();
    }
    if(act==='wd-test'){
      const j = await A('watchdog/test', {});
      toast('#wdMsg', j.ok ? (j.waSent ? 'Test alert Owner WhatsApp par bhej diya gaya!' : 'Alert log ho gaya (WhatsApp socket online hone par bheja jayega).') : (j.error||'Fail'), !j.ok);
      if(j.ok) return V.watchdog();
    }
    if(act==='wd-save'){
      const j = await A('watchdog/config', {
        enabled: !!$('#wdEn')?.checked,
        notifyWhatsApp: !!$('#wdWa')?.checked,
        alertRam: !!$('#wdRam')?.checked,
        alertSubbot: !!$('#wdSb')?.checked,
        alertApi: !!$('#wdApi')?.checked,
        ramThresholdPct: Number($('#wdThresh')?.value || 85),
        cooldownMin: Number($('#wdCool')?.value || 15),
        ownerPhone: ($('#wdOwner')?.value || '').trim()
      });
      toast('#wdMsg', j.ok ? 'Watchdog settings save ho gayin!' : (j.error||'Fail'), !j.ok);
    }
    if(act==='va-save'){
      const j = await A('voiceai/config', {
        globalDm: !!$('#vaGlobal')?.checked,
        replyAsVoice: !!$('#vaVoice')?.checked,
        sendTranscript: !!$('#vaTr')?.checked
      });
      toast('#vaMsg', j.ok ? 'Voice-Note AI defaults save ho gaye!' : (j.error||'Fail'), !j.ok);
    }

    if(act==='pw-change'){
      const j=await A('password',{current:$('#p1').value, next:$('#p2').value});
      toast('#pm', j.ok?'Password tabdeel ho gaya! Dobara login karein.':(j.error||'Fail'), !j.ok);
      if(j.ok) setTimeout(()=>showLogin('Naye password se login karein.'), 1200);
    }
  }catch(err){
    if(err.message!=='Unauthorized') alert('Error: '+err.message);
  }
});

$('#thBtn').onclick=theme;
$('#lo').onclick=doLogout;
$('#goBtn').onclick=doLogin;
$('#pw').onkeydown=e=>{ if(e.key==='Enter') doLogin(); };
$('#v').addEventListener('keydown', e=>{ if(e.key==='Enter' && e.target && e.target.id==='ibReply'){ e.preventDefault(); const btn=$('[data-act="ib-send"]'); if(btn) btn.click(); } });


// Quick Command Palette (Ctrl+K)
function openCmdPalette(){
  const bg=$('#cmdpBg'), inp=$('#cmdpIn');
  if(!bg || !inp) return;
  bg.classList.add('open'); inp.value=''; renderCmdPalette(''); inp.focus();
}
function closeCmdPalette(){ const bg=$('#cmdpBg'); if(bg) bg.classList.remove('open'); }
function renderCmdPalette(q){
  const list=$('#cmdpList'); if(!list) return;
  const term = String(q||'').trim().toLowerCase();
  const items = [
    ...TABS.map(([id,lbl])=>({ label:lbl, hint:'Tab', run:()=>{ tab=id; renderTabs(); loadTab(); } })),
    { label:'🌗 Website themes', hint:'UI', run:()=>theme() },



  ].filter(it => !term || it.label.toLowerCase().includes(term) || it.hint.toLowerCase().includes(term));
  list.innerHTML = items.map((it,idx)=>'<button class="cmdp-item '+(idx===0?'sel':'')+'" data-cidx="'+idx+'"><span>'+E(it.label)+'</span><span class="m">'+E(it.hint)+'</span></button>').join('') || '<div class="m" style="padding:12px">No matching commands.</div>';
  list.__items = items;
}
if($('#cmdBtn')) $('#cmdBtn').onclick = openCmdPalette;
if($('#cmdpBg')) $('#cmdpBg').addEventListener('click', e=>{ if(e.target.id==='cmdpBg') closeCmdPalette(); });
if($('#cmdpIn')) $('#cmdpIn').addEventListener('input', e=>renderCmdPalette(e.target.value));
if($('#cmdpIn')) $('#cmdpIn').addEventListener('keydown', e=>{
  if(e.key==='Escape') return closeCmdPalette();
  if(e.key==='Enter'){ const first=$('#cmdpList')?.__items?.[0]; if(first){ closeCmdPalette(); first.run(); } }
});
if($('#cmdpList')) $('#cmdpList').addEventListener('click', e=>{
  const b=e.target.closest('button[data-cidx]'); if(!b) return;
  const it=$('#cmdpList').__items?.[Number(b.dataset.cidx)];
  if(it){ closeCmdPalette(); it.run(); }
});
document.addEventListener('keydown', e=>{
  if((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); if($('#app')?.style.display!=='none') openCmdPalette(); }
  else if(e.key==='Escape') closeCmdPalette();
});

A('me').then(j=>{ if(j.ok){ CSRF=j.csrf||''; showApp(j.weakPassword); } }).catch(()=>{});
`

const ADMIN_HTML = (preview = false) => BASE(
  'Abdul MD — Admin Panel',
  `<div class="topbar-wrap">
     <div class="admin-header">
       <a class="admin-header-logo" href="/" aria-label="Pairing portal">A</a>
       <div class="brand-title sp">
         <h1 id="admBrandH1">Abdul MD</h1>

       </div>

       <a href="/admin/api">API console</a>
       <button class="g" id="cmdBtn" style="display:none">Find</button>
       <button class="g" id="thBtn" style="padding:7px 12px;font-size:12.5px;">Theme</button>
       <button class="r" id="lo" style="display:none;padding:7px 14px;font-size:12.5px;">Sign out</button>
     </div>
   </div>
   <div class="tabs-bar" id="tabsBar" style="display:none">
     <div class="tabs" id="tb"></div>
   </div>
   <div class="shell">
     <div id="weakBan" class="warn-ban" style="display:none">
       ⚠️ Security Alert: Mojooda admin password kamzor hai. <b>Security</b> tab mein ja kar kam az kam 10 characters ka mazboot password set karein.
     </div>
     <div class="sign" id="login">${website.signArt}<div class="signform"><span class="eyebrow">BOT ADMIN</span><h2>Welcome back</h2><p>Use your owner password to manage Abdul MD.</p><label for="pw">Owner password</label><input id="pw" type="password" autocomplete="current-password" placeholder="Enter password">
<button id="goBtn">Sign in</button><div id="le" role="alert" class="msg"></div>
</div></div>
     <div id="app" style="display:none">
       <div id="v"></div>
     </div>
   </div>
   <div id="cmdpBg" class="cmdp-bg">
     <div class="cmdp-box">
       <input id="cmdpIn" class="cmdp-in" placeholder="🔍 Find a section">
       <div id="cmdpList" class="cmdp-list"></div>
     </div>
   </div>
   <div id="mBg" class="modal-bg">
     <div class="modal">
       <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
         <div style="width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#ef4444,#b91c1c);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">🔐</div>
         <div>
           <h3 id="mTitle" style="margin:0;font-size:15px;">Confirm Password</h3>
           <p id="mDesc" class="m" style="margin:2px 0 0;"></p>
         </div>
       </div>
       <input id="mPw" type="password" style="width:100%;margin:10px 0" placeholder="Admin Password dubara darj karein">
       <div class="row">
         <button id="mOk" class="r sp">✓ Confirm</button>
         <button id="mCancel" class="g">Cancel</button>
       </div>
     </div>
   </div>`,
  preview ? "" : ADMIN_JS
)

module.exports = { ADMIN_HTML, STATUS_HTML }
