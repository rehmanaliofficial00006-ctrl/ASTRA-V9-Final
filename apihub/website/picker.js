// A user's browser preference only. The WhatsApp card theme is a separate setting.
const key = 'astra.website.theme'
const root = document.documentElement
let active
let dialog
function saved() {
  try {
    const id = localStorage.getItem(key)
    if (id) return id
    // Respect the old day/night setting until the first explicit website selection.
    const mode = localStorage.getItem('abdul_portal_theme') || localStorage.getItem('t') || localStorage.getItem('axt_theme')
    if (mode && mode.includes('light')) return 'lagoon'
  } catch {}
  return defaultId
}
function select(id, persist = true) {
  active = themes.find(t => t.id === id) || themes[0]
  root.dataset.site = active.id
  root.dataset.theme = root.dataset.t = active.mode
  if (persist) {
    try { localStorage.setItem(key,active.id) } catch {}
    document.dispatchEvent(new CustomEvent('astra:theme',{detail:active.id}))
  }
  document.querySelectorAll('[data-choose-site]').forEach(el => {
    el.setAttribute('aria-pressed',String(el.dataset.chooseSite === active.id))
  })
  document.querySelectorAll('[data-site-name]').forEach(el => {el.textContent = active.name})
  document.querySelectorAll('[data-site-index]').forEach(el => {
    el.textContent = String(1 + themes.indexOf(active)).padStart(2,'0') + ' / ' + themes.length
  })
  document.querySelectorAll('.site-landscape').forEach(el => {
    if (el.dataset.painted === active.id) return
    landscape(el,active)
    el.dataset.painted = active.id
  })
}
select(saved(),false)
function openPicker() {
  if(!dialog || dialog.open) return
  dialog.showModal()
  dialog.querySelector('[aria-pressed="true"]').focus()
}
window.AstraWebsite = { open:openPicker, select }
window.addEventListener('storage',e=>{if(e.key===key) select(e.newValue,false)})
window.addEventListener('pageshow',e=>{if(e.persisted)select(saved(),false)})
document.addEventListener('DOMContentLoaded',()=>{
  const palette = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c3 0 .8-2.5 1.4-4 .9-2 3.7-.7 5.7-2C24.6 11.5 19.5 3 12 3Z"/><g fill="currentColor" stroke="none"><circle cx="7" cy="13" r="1.45"/><circle cx="9" cy="8" r="1.45"/><circle cx="14" cy="7.5" r="1.45"/><circle cx="17" cy="11" r="1.45"/></g></svg>'
  document.querySelectorAll('#thBtn,#themeBtn').forEach(button=>{
    button.classList.add('site-switch')
    button.title='Website themes'
    button.setAttribute('aria-haspopup','dialog')
    button.innerHTML = palette+'<span>Themes</span>'
    button.onclick = openPicker
  })
  dialog=document.createElement('dialog')
  dialog.id='site-picker'
  dialog.setAttribute('aria-labelledby','site-picker-title')
  dialog.innerHTML='<div class="site-caption"><h2 id="site-picker-title">Website themes</h2><button type="button" aria-label="Close">×</button></div><div class="site-options"></div>'
  document.body.append(dialog)
  dialog.querySelector('button').onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  const dock=document.querySelector('.site-dock')
  const options=dialog.querySelector('.site-options')
  for (const theme of themes) {
    for (const target of [options,dock].filter(Boolean)){
      const button=document.createElement('button')
      button.type='button'
      button.title=theme.name
      button.setAttribute('aria-label',theme.name)
      button.dataset.chooseSite=theme.id
      if(target===dock){
        button.draggable=true
        button.ondragstart=e=>e.dataTransfer.setData('application/x-astra-theme',theme.id)
      }
      const swatch=document.createElement('i')
      swatch.style.background='radial-gradient(circle at 64% 42%,'+theme.sky[3]+' 16%,transparent 17%),linear-gradient(150deg,transparent 60%,'+theme.sky[5]+' 61%),linear-gradient(28deg,'+theme.sky[6]+' 36%,transparent 37%),linear-gradient('+theme.sky.slice(0,3).join(',')+')'
      button.append(swatch)
      if(target===options)button.append(theme.name)
      button.onclick=()=>{select(theme.id);dialog.close()}
      target.append(button)
    }
  }
  function cycle(direction) {
    select(themes[(themes.indexOf(active)+direction+themes.length)%themes.length].id)
  }
  document.querySelectorAll('[data-step-site]').forEach(el=>el.onclick=()=>cycle(Number(el.dataset.stepSite)))
  if(dock){
    dock.title='Drag a theme onto the pairing card to apply it'
    const card=document.querySelector('.pair-card')
    if(card){
      card.ondragover=e=>{if(e.dataTransfer.types.includes('application/x-astra-theme'))e.preventDefault()}
      card.ondrop=e=>{
        const id=e.dataTransfer.getData('application/x-astra-theme')
        if(themes.some(t=>t.id===id)){ e.preventDefault(); select(id) }
      }
    }
  }
  if(dock) document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('input,textarea,select,[contenteditable],dialog')||document.querySelector('dialog[open]')) return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      cycle(e.key==='ArrowLeft'?-1:1)
      if(dock.contains(e.target))dock.querySelector('[aria-pressed=true]').focus()
    }
  })
  select(active.id,false)
})
