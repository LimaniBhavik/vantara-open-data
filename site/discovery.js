;(() => {
  const open = document.querySelector('.open-search')
  const dialog = document.createElement('dialog')
  dialog.className = 'lookup'
  dialog.setAttribute('aria-labelledby', 'lookup-title')
  dialog.innerHTML = '<form method="dialog"><button>Close ×</button><h2 id="lookup-title">Search all records</h2></form><input aria-label="Search all records" type="search" placeholder="Name, case ID, country or publisher" autofocus><div role="status"></div><div class="hits"></div><div class="audit-pager"><button>Previous</button><button>Next</button></div>'
  document.body.append(dialog)
  const query = dialog.querySelector('input')
  const group=document.createElement('select')
  group.setAttribute('aria-label','Record type')
  group.add(new Option('All records',''))
  query.after(group)
  group.onchange=search
  const hits = dialog.querySelector('.hits')
  const status = dialog.querySelector('[role=status]')
  const clean = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  function paginate(pager, output, render) {
    let page = 0, records = []
    const [prev,next] = pager.querySelectorAll('button')
    function draw() {
      const i = page * 10
      output.textContent = records.length ? (i+1)+'–'+Math.min(i+10,records.length)+' of '+records.length : 'No results. Try a shorter search.'
      pager.hidden = records.length <= 10
      prev.disabled = !page
      next.disabled = i+10 >= records.length
      render(records.slice(i,i+10))
    }
    function go(delta) {
      page += delta
      draw()
      output.tabIndex = -1
      output.focus({preventScroll:true})
      output.scrollIntoView({block:'nearest'})
    }
    prev.onclick=()=>go(-1)
    next.onclick=()=>go(1)
    return list=>{records=list;page=0;draw()}
  }
  const show=paginate(dialog.querySelector('.audit-pager'),status,rows=>{
    hits.replaceChildren()
    for(const [type,title,detail,url] of rows) {
      const a=document.createElement('a')
      a.href=url
      for(const [tag,value] of [['small',type],['b',title],['span',detail]]) {
        const item=document.createElement(tag)
        item.textContent=value
        a.append(item)
      }
      hits.append(a)
    }
  })
  let index
  function search(){
    const terms=clean(query.value).trim().split(/\s+/)
    if(index) show(index.filter(item=>(!group.value||group.value===item.row[0])&&terms.every(t=>item.text.includes(t))).map(item=>item.row))
  }
  query.oninput=search
  dialog.addEventListener("keydown",event=>{
    if(event.key==="Escape"){event.preventDefault();dialog.close()}
  })
  open.onclick=async()=>{
    dialog.showModal()
    query.focus()
    if(!index){
      dialog.querySelector('.audit-pager').hidden=true
      status.textContent='Loading records…'
      try {
        const response=await fetch('/search-index.json')
        if(!response.ok) throw Error()
        index=(await response.json()).map(row=>({row,text:clean(row.slice(0,3).join(' '))}))
        for(const type of [...new Set(index.map(i=>i.row[0]))].sort())group.add(new Option(type,type))
      } catch {
        status.textContent='Search unavailable. Close and reopen to retry.'
        return
      }
    }
    search()
  }
  document.addEventListener('keydown', e=>{
    if(e.key==='/'&&!dialog.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches('input,select,textarea,[contenteditable]')){
      e.preventDefault()
      open.click()
    }
  })
  const publisher=document.getElementById('publisher')
  if(publisher){
    const review=document.getElementById('unresolved')
    const sources=[...document.querySelectorAll('#register-list details')]
    const display=paginate(document.querySelector('section .audit-pager'),document.getElementById('link-count'),rows=>{
      for(const node of sources) node.hidden=!rows.includes(node)
    })
    publisher.oninput=review.onchange=()=>display(sources.filter(n=>(!review.checked||n.dataset.status==='Review')&&clean(n.textContent).includes(clean(publisher.value.trim()))))
    publisher.oninput()
  }
})()

// Reading preferences stay on this device. Native dialogs handle focus and Escape.
;(() => {
  const trigger = document.querySelector('.reading-open')
  if (!trigger) return
  const panel = document.createElement('dialog')
  panel.className = 'reader'
  panel.setAttribute('aria-labelledby', 'reader-title')
  panel.innerHTML = `<form method="dialog">
    <h2 id="reader-title">Reading settings</h2>
    <label>Colour theme<select name="theme">
      <option value="day">Daylight</option><option value="night">Dark</option>
      <option value="contrast">High contrast</option></select></label>
    <label><input type="checkbox" name="large"> Presentation size</label>
    <label><input type="checkbox" name="still"> Reduce motion</label>
    <p>Applies to all pages on this device. Your system’s reduced motion setting always takes priority.</p>
    <button type="reset">Reset</button> <button value="done">Done</button></form>`
  document.body.append(panel)
  const form = panel.querySelector('form')
  const {theme, large, still} = form.elements
  const root = document.documentElement
  const key = 'vantara.reading.v1'
  function apply() {
    root.dataset.theme = theme.value
    root.classList.toggle('presentation', large.checked)
    root.classList.toggle('still', still.checked)
    try { localStorage.setItem(key, JSON.stringify([theme.value,large.checked,still.checked])) } catch {}
  }
  try {
    const values = JSON.parse(localStorage.getItem(key))
    if (values && ['day','night','contrast'].includes(values[0])) {
      theme.value = values[0]
      large.checked = values[1]
      still.checked = values[2]
      apply()
    }
  } catch {}
  form.onchange = apply
  form.onreset = () => queueMicrotask(apply)
  const menu = trigger.closest('details')
  trigger.onclick = () => { menu.open = false; panel.showModal() }
  panel.onclose = () => menu.querySelector('summary').focus()
  menu.addEventListener('focusout', () => requestAnimationFrame(() => {
    if (!menu.contains(document.activeElement)) menu.open = false
  }))
  for (const table of document.querySelectorAll('table')) {
    const wrap = table.parentElement
    if (['auto','scroll'].includes(getComputedStyle(wrap).overflowX)) {
      wrap.tabIndex = 0
      wrap.setAttribute('role','region')
      if (!wrap.hasAttribute('aria-label')) wrap.setAttribute('aria-label', table.caption?.textContent || 'Scrollable data table')
    }
  }
})()

;(() => {
  const guide = document.querySelector('#stories')
  if (!guide) return
  const controls = [...guide.querySelectorAll('.story-nav a')]
  const panels = controls.map(link => document.getElementById(link.hash.slice(1)))
  function select(index) {
    controls.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'true')
      else link.removeAttribute('aria-current')
      panels[i].hidden = i !== index
    })
  }
  function restore() {
    select(Math.max(0, controls.findIndex(link => link.hash === location.hash)))
  }
  controls.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    select(i)
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
  }))
  window.addEventListener('popstate', restore)
  restore()
})()
