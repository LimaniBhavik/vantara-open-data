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
  const found=all.filter(r=>words.every(w=>(r[1]+' '+r[2]+' '+(r[6]||'')).toLowerCase().includes(w)))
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
  for(const [slug,name,latin,count,icon,photo,matched] of found.slice(start,start+size)){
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
   for(const [tag,value] of [['b',name],['i',matched&&matched!==latin?latin+' · '+matched:latin],['span',count+' · 2024–25 closing'],['small',photo?photo[4]+' · '+photo[5]:'Original illustration']]){
    const el=document.createElement(tag);el.textContent=value;a.append(el)
   }
   if(!preview){
    const link=document.createElement('strong')
    link.textContent='View profile →'
    a.append(link)
    a.style.setProperty('--animal',JSON.stringify(icon))
   }
   grid.append(a)
  }
  if(preview)root.querySelector('.see-all').href='/species?q='+encodeURIComponent(input.value)
 }
 input.oninput=()=>{page=1;render()}
 const io=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  io.disconnect()
  fetch('/profiles.json').then(r=>r.json()).then(rows=>{all=rows;render()}).catch(()=>status.textContent='Directory unavailable. Reload to retry.')
 },{rootMargin:'500px'})
 io.observe(root)
}
if(!reduced){
 const once=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return
  const offset=(seed%5-2)*5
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
