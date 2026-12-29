(() => {
  const open = document.querySelector('.open-search')
  const dialog = document.createElement('dialog')
  dialog.className = 'lookup'
  dialog.setAttribute('aria-labelledby', 'lookup-title')
  dialog.innerHTML = '<form method="dialog"><button>Close ×</button><h2 id="lookup-title">Search all records</h2></form><input aria-label="Search all records" type="search" placeholder="Name, case ID, country or publisher" autofocus><div role="status"></div><div class="hits"></div><div class="audit-pager"><button>Previous</button><button>Next</button></div>'
  document.body.append(dialog)
  const query = dialog.querySelector('input')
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
    if(index) show(index.filter(item=>terms.every(t=>item.text.includes(t))).map(item=>item.row))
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
