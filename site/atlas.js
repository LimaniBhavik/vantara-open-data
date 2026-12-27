(()=>{
const root=document.querySelector('.finder')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
if(root){
 const input=root.querySelector('input'), grid=root.querySelector('.tiles'),status=root.querySelector('output')
 const more=root.querySelector('button'), preview=root.dataset.mode==='preview'
 let all=[],limit=preview?4:12
 const render=()=>{
  const words=input.value.toLowerCase().trim().split(/\s+/)
  const found=all.filter(r=>words.every(w=>(r[1]+' '+r[2]+' '+(r[6]||'')).toLowerCase().includes(w)))
  status.textContent=found.length?('Showing '+Math.min(limit,found.length)+' of '+found.length):'No match. Try a shorter name.'
  grid.replaceChildren()
  for(const [slug,name,latin,count,icon,photo,matched] of found.slice(0,limit)){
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
   grid.append(a)
  }
  if(preview)root.querySelector('.see-all').href='/species?q='+encodeURIComponent(input.value)
  more.hidden=preview||limit>=found.length
 }
 input.oninput=()=>{limit=preview?4:12;render()}
 more.onclick=()=>{limit+=12;render()}
 if(!preview)input.value=new URLSearchParams(location.search).get('q')||''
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
  target.animate([{opacity:.5,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:440,easing:'ease-out'})
  target.querySelectorAll('progress').forEach(el=>el.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:680}))
  once.unobserve(target)
 }))
 document.querySelectorAll('section, .field header,h1,h2').forEach(el=>once.observe(el))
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
 const group=p.startsWith('/species/')?'profile':p.startsWith('/species')?'atlas':p.startsWith('/organizations')?'organisations':'home'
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
 let timer
 function play(on){
  clearTimeout(timer)
  motion.classList.toggle('playing',on)
  button.textContent=on?'Stop movement':'Play movement'
  button.setAttribute('aria-pressed',String(on))
  if(on)timer=setTimeout(()=>play(false),4600)
 }
 button.onclick=()=>play(!motion.classList.contains('playing'))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){observer.disconnect();play(true)}
  },{threshold:.45})
  observer.observe(motion)
 }
})()
