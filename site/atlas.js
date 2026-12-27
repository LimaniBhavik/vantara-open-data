const input=document.querySelector('.field input')
if(input) input.oninput=()=>{
 let n=0
 for(const a of document.querySelectorAll('.cards a')){
  a.hidden=!a.textContent.toLowerCase().includes(input.value.trim().toLowerCase())
  if(!a.hidden)n++
 }
 document.querySelector('output').textContent=n+' records'
}
const taxon=document.querySelector('#taxon')?.textContent
if(taxon && /^[A-Z][a-z]+ [a-z]+$/.test(taxon)){
 fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(taxon.replace(' ','_')))
 .then(r=>r.json()).then(d=>{
 const url=d.thumbnail?.source
 if(!url?.startsWith('https://upload.wikimedia.org/wikipedia/commons/thumb/') || !d.extract?.includes(taxon))return
 const img=new Image(), credit=document.createElement('a')
 credit.href='https://commons.wikimedia.org/wiki/File:'+url.split('/').at(-2)
 credit.textContent='Reference image · author & licence ↗'
 img.alt=taxon+' · Wikimedia reference image'
 img.onload=()=>document.querySelector('figure').replaceChildren(img,credit)
 img.src=url
 }).catch(()=>{})
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const once=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 target.animate([{opacity:.45,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})
 target.querySelectorAll('progress').forEach(el=>el.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:700}))
 once.unobserve(target)
 }))
 document.querySelectorAll('section, .field header').forEach(el=>once.observe(el))
}
