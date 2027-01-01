(()=>{
const root=document.querySelector('.finder')
const seed=[...location.pathname.replace(/\.html$/,'')].reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261)
const search=document.querySelector('#subject-search')
if(search){
 const cards=[...document.querySelectorAll('.cards a')]
 search.oninput=()=>{
  let n=0
  for(const a of cards){
   a.hidden=!a.textContent.toLowerCase().includes(search.value.trim().toLowerCase())
   if(!a.hidden)n++
  }
  document.querySelector('output').textContent=n+' matching subjects'
 }
 search.oninput()
}
const panels=[...document.querySelectorAll('.evidence-panel')]
if(panels.length){
 const jump=document.createElement('nav')
 jump.className='jump'
 jump.setAttribute('aria-label','On this page')
 panels.forEach((panel,i)=>{
  panel.id='evidence-'+i
  const a=document.createElement('a')
  a.textContent=panel.querySelector('h2').firstChild.textContent.trim()
  a.href='#'+panel.id
  jump.append(a)
 })
 document.querySelector('.field header').after(jump)
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
if(root){
 const input=root.querySelector('input'), grid=root.querySelector('.tiles'),status=root.querySelector('output')
 const preview=root.dataset.mode==='preview', size=preview?4:10
 const params=new URLSearchParams(location.search)
 let all=[],page=Math.max(1,parseInt(params.get('page'),10)||1)
 const toolbar=document.createElement('div')
 toolbar.className='atlas-tools'
 status.before(toolbar)
 toolbar.append(status)
 const pager=document.createElement('nav')
 pager.setAttribute('aria-label','Species pages')
 pager.className='atlas-pages'
 grid.after(pager)
 const button=(label,action,parent)=>{
  const b=document.createElement('button')
  b.type='button';b.textContent=label;b.onclick=action;parent.append(b)
  return b
 }
 const selected=new Set((params.get('compare')||'').split(',').filter(Boolean).slice(0,3))
 let favourites=new Set(), saved=[]
 try{
  favourites=new Set(JSON.parse(localStorage.getItem('atlas.stars')||'[]'))
  saved=JSON.parse(localStorage.getItem('atlas.views')||'[]')
 }catch{}
 const make=(tag,parent,text)=>{
  const el=document.createElement(tag)
  if(text!==undefined)el.textContent=text
  parent.append(el)
  return el
 }
 const tools=document.createElement('div')
 tools.className='collection'
 const filters=make('div',tools)
 filters.className='refine'
 const notice=make('p',tools)
 notice.setAttribute('role','status')
 const remember=(key,value)=>{
  try{localStorage.setItem(key,JSON.stringify(value));return true}
  catch{notice.textContent='Storage unavailable. Changes last until reload.';return false}
 }
 const dropdown=(title,key,items)=>{
  const label=make('label',filters,title)
  const field=make('select',label)
  for(const [value,name] of items)field.add(new Option(name,value))
  field.value=params.get(key)||''
  if(field.selectedIndex<0)field.selectedIndex=0
  field.onchange=()=>{
   if(field.value)params.set(key,field.value)
   else params.delete(key)
   page=1;render()
  }
  return field
 }
 const years=['2020-21','2021-22','2022-23','2023-24','2024-25']
 const group=dropdown('Report group','group',[['','All groups'],['Mammalia','Mammals'],['Aves','Birds'],['Reptilia','Reptiles'],['Amphibia','Amphibians'],['Arthropoda','Arthropods'],['Mollusca','Molluscs']])
 const year=dropdown('Inventory year','year',[['','Latest available'],...years.map(y=>[y,y])])
 const categories={feeding:'Diet',enclosures:'Enclosure',care_intervals:'Care interval',rescues:'Rescue country'}
 const evidence=dropdown('Linked evidence','evidence',[['','All profiles'],...Object.entries(categories)])
 const scope=dropdown('Photo scope','scope',[['','Any scope'],['exact name','Exact name'],['related name','Related name'],['parent species','Parent species'],['genus','Genus'],['unresolved','Illustration only']])
 const favourite=button('★ Favourites',()=>{
  if(params.has('stars'))params.delete('stars')
  else params.set('stars','1')
  page=1;render()
 },filters)
 button('Reset filters',()=>{
  for(const k of ['group','year','evidence','scope','stars'])params.delete(k)
  for(const f of [group,year,evidence,scope])f.value=''
  input.value='';page=1;render()
 },filters)
 const library=make('details',tools)
 make('summary',library,'Saved research views')
 make('p',library,'Favourites and views stay in this browser. Save up to 12 views including the current comparison.')
 const title=make('input',library)
 title.placeholder='View name'
 title.setAttribute('aria-label','View name')
 title.maxLength=60
 button('Save view',()=>{
  if(!title.value.trim()||saved.length>=12){notice.textContent='Enter a name and keep up to 12 views.';return}
  saved.push([title.value.trim(),params.toString()])
  remember('atlas.views',saved);title.value='';showViews()
 },library)
 const links=make('div',library)
 function showViews(){
  links.replaceChildren()
  saved.forEach(([name,query],i)=>{
   const line=make('div',links)
   make('a',line,name).href='/species?'+new URLSearchParams(query)
   button('Delete',()=>{saved.splice(i,1);remember('atlas.views',saved);showViews()},line).setAttribute('aria-label','Delete '+name)
  })
 }
 showViews()
 const comparison=make('div',tools)
 comparison.className='compare-box'
 let focusYear=years[4]
 function drawComparison(){
  comparison.replaceChildren()
  const set=[...selected].map(id=>all.find(r=>r[0]===id)).filter(Boolean)
  if(!set.length){make('p',comparison,'Choose Compare on up to three profiles to view inventory history and care evidence together.');return}
  make('h3',comparison,'Compare profiles')
  make('p',comparison,'Closing counts share a scale. A missing year is unknown. Each care example links to the first matching record. Group examples may apply to several species.')
  const tabs=make('div',comparison)
  for(const y of years){
   const tab=button(y,()=>{focusYear=y;drawComparison();comparison.querySelector('[aria-pressed=true]').focus({preventScroll:true})},tabs)
   tab.setAttribute('aria-pressed',String(y===focusYear))
  }
  const cards=make('div',comparison)
  cards.className='comparisons'
  cards.setAttribute('aria-live','polite')
  const max=Math.max(1,...set.flatMap(r=>Object.values(r[8])))
  for(const [id,name,latin,,,,,category,history,records] of set){
   const col=make('article',cards)
   const href='/species/'+id
   make('a',col,name).href=href
   make('i',col,latin+' · '+category)
   make('strong',col,focusYear+' · '+(history[focusYear]??'No record'))
   for(const y of years){
    const line=make('div',col)
    line.className='history-line'
    make('small',line,y)
    const bar=make('progress',line)
    bar.max=max;bar.value=history[y]??0
    if(history[y]===undefined)bar.style.visibility='hidden'
    bar.setAttribute('aria-label',name+' '+y)
    make('b',line,history[y]??'—')
   }
   for(const [key,label] of Object.entries(categories)){
    const item=records[key]
    make('b',col,label)
    if(!item){make('small',col,'No linked record');continue}
    const [n,context,value,record]=item
    make('small',col,context+' · '+n+' linked')
    make('a',col,value+' ↗').href=href+'#'+key+'-'+record
   }
   button('Remove',()=>{selected.delete(id);render();status.tabIndex=-1;status.focus()},col)
  }
 }
 if(!preview)toolbar.before(tools)
 const view=mode=>{
  grid.dataset.view=mode
  for(const b of toolbar.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
  if(!preview){
   params.set('view',mode)
   history.replaceState(null,'','?'+params)
  }
 }
 if(!preview){
  input.value=params.get('q')||''
  for(const mode of ['grid','list']){
   const b=button(mode==='grid'?'Grid':'List',()=>view(mode),toolbar)
   b.dataset.mode=mode
  }
  view(params.get('view')==='list'?'list':'grid')
 }
 const go=n=>{
  page=n;render()
  status.tabIndex=-1
  status.focus({preventScroll:true})
  toolbar.scrollIntoView({block:'start'})
 }
 const render=()=>{
  const words=input.value.toLowerCase().trim().split(/\s+/)
  if(!preview){
   favourite.setAttribute('aria-pressed',String(params.has('stars')))
   if(selected.size)params.set('compare',[...selected].join(','))
   else params.delete('compare')
   drawComparison()
  }
  const found=all.filter(r=>(preview||(
   (!group.value||group.value===r[7])&&(!year.value||year.value in r[8])&&
   (!scope.value||scope.value===r[10])&&(!evidence.value||r[9][evidence.value])&&
   (!params.has('stars')||favourites.has(r[0]))))&&words.every(w=>(r[1]+' '+r[2]+' '+(r[6]||'')).toLowerCase().includes(w)))
  const pages=Math.max(1,Math.ceil(found.length/size))
  page=preview?1:Math.min(page,pages)
  const start=(page-1)*size
  status.textContent=found.length?('Showing '+(start+1)+'–'+Math.min(start+size,found.length)+' of '+found.length):'No match. Try a shorter name.'
  pager.replaceChildren()
  pager.hidden=preview||pages<2
  if(!preview){
   params.set('page',page)
   if(input.value)params.set('q',input.value)
   else params.delete('q')
   history.replaceState(null,'','?'+params)
   button('‹ Prev',()=>go(page-1),pager).disabled=page===1
   let last=0
   for(let n=1;n<=pages;n++){
    if(n!==1&&n!==pages&&Math.abs(page-n)>1)continue
    if(last&&last+1<n)pager.append('…')
    const b=button(n,()=>go(n),pager)
    b.setAttribute('aria-label','Page '+n)
    if(n===page)b.setAttribute('aria-current','page')
    last=n
   }
   button('Next ›',()=>go(page+1),pager).disabled=page===pages
  }
  grid.replaceChildren()
  for(const [slug,name,latin,count,icon,photo,matched,category,historyByYear] of found.slice(start,start+size)){
   const latest=(!preview&&year.value)||Object.keys(historyByYear).sort().pop()
   const a=document.createElement('a')
   a.href='/species/'+slug
   const visual=document.createElement('div')
   visual.className='visual'
   visual.textContent=icon
   {
    const image=new Image()
    image.alt=name
    image.loading='lazy'
    image.decoding='async'
    image.referrerPolicy='no-referrer'
    image.onerror=()=>image.remove()
    image.onload=()=>image.classList.add('ready')
    image.src=photo?photo[2]:'/art/'+slug+'.svg'
    visual.append(image)
   }
   a.append(visual)
   for(const [tag,value] of [['b',name],['i',matched&&matched!==latin?latin+' · '+matched:latin],['span',historyByYear[latest]+' · '+latest.replace('-','–')+' closing · '+category],['small',photo?photo[4]+' · '+photo[5]:'Original illustration']]){
    const el=document.createElement(tag);el.textContent=value;a.append(el)
   }
   if(!preview){
    const link=document.createElement('strong')
    link.textContent='View profile →'
    a.append(link)
    a.style.setProperty('--animal',JSON.stringify(icon))
   }
   if(preview)grid.append(a)
   else{
    const tile=make('div',grid)
    tile.className='atlas-tile'
    tile.append(a)
    const controls=make('div',tile)
    const star=button('☆',()=>{
     if(favourites.has(slug))favourites.delete(slug)
     else favourites.add(slug)
     remember('atlas.stars',[...favourites])
     if(params.has('stars')){render();favourite.focus()}else updateStar()
    },controls)
    function updateStar(){
     star.textContent=favourites.has(slug)?'★':'☆'
     star.setAttribute('aria-pressed',String(favourites.has(slug)))
     star.setAttribute('aria-label','Favourite '+name)
    }
    updateStar()
    const compare=button('Compare',()=>{
     if(selected.has(slug))selected.delete(slug)
     else if(selected.size<3)selected.add(slug)
     else {notice.textContent='Remove a profile before adding another.';notice.scrollIntoView({block:'nearest'});return}
     notice.textContent=''
     if(selected.size)params.set('compare',[...selected].join(','))
     else params.delete('compare')
     history.replaceState(null,'','?'+params)
     compare.setAttribute('aria-pressed',String(selected.has(slug)))
     drawComparison()
     comparison.scrollIntoView({block:'nearest'})
    },controls)
    compare.setAttribute('aria-pressed',String(selected.has(slug)))
    compare.setAttribute('aria-label','Compare '+name)
   }
  }
  if(preview)root.querySelector('.see-all').href='/species?q='+encodeURIComponent(input.value)
 }
 input.oninput=()=>{page=1;render()}
 const io=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  io.disconnect()
  fetch('/profiles.json').then(r=>r.json()).then(rows=>{all=rows
   for(const slug of selected)if(!all.some(r=>r[0]===slug))selected.delete(slug)
   render()}).catch(()=>status.textContent='Directory unavailable. Reload to retry.')
 },{rootMargin:'500px'})
 io.observe(root)
}
if(!reduced){
 const once=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return
  const offset=innerWidth<600?0:(seed%5-2)*5
  const initial=target.matches('article')?'translateY(10px)':('translate('+offset+'px,'+(8+seed%13)+'px)')
  target.animate([{opacity:.48,transform:initial},{opacity:1,transform:'none'}],{duration:340+seed%210,easing:'ease-out'})
  target.querySelectorAll('progress').forEach(el=>el.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:680}))
  once.unobserve(target)
 }))
 document.querySelectorAll('section, .field header,h1,h2, .evidence-panel article').forEach(el=>once.observe(el))
}
const panel=document.createElement('aside')
panel.className='usage'
panel.innerHTML='<label><input type="checkbox"> Share anonymous page counts</label> <small>Optional · sends only the page category to a daily counter. Totals go to a private Kaggle dataset. Your choice stays on this device.</small>'
document.body.append(panel)
const toggle=panel.querySelector('input')
const blocked=navigator.globalPrivacyControl||navigator.doNotTrack==='1'
toggle.disabled=!!blocked
let sent=false
function count(){
 if(sent||blocked||!toggle.checked)return
 sent=true
 const p=location.pathname
 const group=(p.startsWith('/species/')||p.startsWith('/subjects/'))?'profile':(p.startsWith('/species')||p.startsWith('/subjects'))?'atlas':p.startsWith('/organizations')?'organisations':'home'
 fetch('/count',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'X-Page-Group':group},keepalive:true}).catch(()=>{})
}
try{toggle.checked=!blocked&&localStorage.getItem('shareCounts')==='yes'}catch{}
toggle.onchange=()=>{try{localStorage.setItem('shareCounts',toggle.checked?'yes':'no')}catch{}count()}
count()
})()
for(const photo of document.querySelectorAll('figure img[referrerpolicy]')){
 const missing=()=>{photo.replaceWith(document.createTextNode('Reference photo unavailable · '))}
 if(photo.complete&&!photo.naturalWidth)missing()
 else photo.addEventListener('error',missing,{once:true})
}
;(()=>{
 const menu=document.querySelector('.explore-menu')
 if(menu){
  document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false})
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
 }
 const motion=document.querySelector('.motion')
 if(!motion)return
 const button=motion.querySelector('button')
 const rhythm=[...location.pathname.replace(/\.html$/,'')].reduce((v,c)=>Math.imul(v^c.charCodeAt(0),16777619)>>>0,2166136261)
 motion.dataset.rhythm=String(rhythm)
 let timer
 function play(on){
  clearTimeout(timer)
  motion.classList.toggle('playing',on)
  button.textContent=on?'Stop movement':'Play movement'
  button.setAttribute('aria-pressed',String(on))
  if(on){
   const cycles=new Map()
   for(const animation of motion.getAnimations({subtree:true})){
    const type=animation.animationName
    const pair=type==='wild-step'?'feet':type
    if(!cycles.has(pair))cycles.set(pair,((rhythm>>>cycles.size*4)%997)/997)
    const variation=cycles.get(pair)
    animation.playbackRate=.77+variation*.48
    animation.currentTime=variation*300
   }
   timer=setTimeout(()=>play(false),4600)
  }
 }
 button.onclick=()=>play(!motion.classList.contains('playing'))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){observer.disconnect();play(true)}
  },{threshold:.45})
  observer.observe(motion)
 }
})()

;(() => {
 const panel=document.querySelector('.geography')
 if(!panel)return
 const [role,animal,period]=panel.querySelectorAll('.geo-controls select,.geo-controls input')
 const rows=[...panel.querySelectorAll('article')]
 const roles=['rescue_country','transfer_from','return_country','country_of_origin']
 const places=[...panel.querySelectorAll('[data-place]')]
 const country=places.find(a=>a.pathname===location.pathname.replace(/\.html$/,''))?.dataset.place
 for(const value of [...new Set(rows.map(a=>a.dataset.period))].sort())period.add(new Option(value,value))
 const status=panel.querySelector('output')
 function filter(){
  const counts=new Map(), routes=new Set()
  let total=0
  for(const row of rows){
   const d=row.dataset
   const keys=role.value && role.value!=='unknown'?[role.value]:roles
   const codes=new Set(keys.map(k=>d[k]).filter(Boolean))
   const match=role.value==='unknown'?(!d.rescue_country&&d.id.startsWith('RES')):!role.value||(country?codes.has(country):codes.size>0)
   row.hidden=!(match&&(!period.value||period.value===d.period)&&
    (row.querySelector('h3').textContent+' '+d.id).toLowerCase().includes(animal.value.toLowerCase().trim()))
   if(row.hidden)continue
   total++
   for(const key of keys){
    if(!d[key]||d[key]==='IND'||key==='rescue_country')continue
    routes.add(key+':'+d[key])
   }
   for(const code of codes)counts.set(code,(counts.get(code)||0)+1)
  }
  const svg=panel.querySelector('.earth')
  svg.querySelectorAll('path').forEach(el=>el.remove())
  const point=code=>svg.querySelector('[data-point='+code+'] circle')
  const origin=point('IND')
  for(const route of routes){
   const [kind,code]=route.split(':')
   const target=point(code)
   const x=origin.cx.baseVal.value,y=origin.cy.baseVal.value
   const u=target.cx.baseVal.value,v=target.cy.baseVal.value
   const arc=document.createElementNS(svg.namespaceURI,'path')
   arc.setAttribute('d','M'+x+' '+y+' Q'+(x+u)/2+' '+Math.max(1,Math.min(y,v)-Math.abs(x-u)*.18)+' '+u+' '+v)
   arc.setAttribute('class',kind)
   svg.insertBefore(arc,svg.querySelector('a'))
  }
  for(const a of places){
   const n=counts.get(a.dataset.place)||0
   a.querySelector('b').textContent=n
   a.hidden=!n
   const dot=panel.querySelector('[data-point='+a.dataset.place+']')
   dot.style.display=n?'':'none'
   dot.querySelector('circle').setAttribute('r',Math.min(5,1.9+Math.sqrt(n)*.55))
  }
  status.textContent=total+' matching records'
  panel.querySelector('button').disabled=!total
  panel.querySelector('.accounts').scrollTop=0
 }
 panel.oninput=filter
 filter()
 panel.querySelector('button').onclick=async function(){
  this.disabled=true
  try{
   const data=await fetch('/assets/explorer.json').then(r=>r.json())
   const ids=new Set(rows.filter(r=>!r.hidden).map(r=>r.dataset.id))
   const results=[...data.rescues,...data.transfers].filter(r=>ids.has(r.record_id))
   const columns=[...new Set(results.flatMap(Object.keys))]
   const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"'
   const csv=[columns.join(','),...results.map(r=>columns.map(k=>quote(r[k])).join(','))].join('\r\n')
   const link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
   link.download='vantara-'+(country||'world')+'-v2.8.0.csv'
   link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),5000)
  }catch{status.textContent='Download failed. Please retry.'}
  finally{this.disabled=false}
 }
})()
