;(()=>{
 const el=id=>document.getElementById(id)
 el('find40').onsubmit=e=>{
  e.preventDefault()
  const dialog=document.querySelector('.lookup')
  dialog.querySelector('select').value=''
  dialog.querySelector('input').value=el('term40').value
  document.querySelector('.open-search').click()
 }
 function add(root,tag,text,href){
  const node=document.createElement(tag)
  node.textContent=text
  if(href)node.href=href
  root.append(node)
  return node
 }
 function start([profiles,sources]){
  const lang=['en','hi','gu'].indexOf(document.documentElement.lang)
  const t=(...words)=>words[lang]||words[0]
  const key='vod.portal40',pick=el('pick40'),period=el('period40')
  const years=['2020-21','2021-22','2022-23','2023-24','2024-25']
  const missing=t('No published row','प्रकाशित पंक्ति नहीं','પ્રકાશિત નોંધ નથી')
  const closing=t('Closing count','अंतिम संख्या','અંતિમ સંખ્યા')
  const feedback=el('feedback40')
  function read(k,fallback){
   try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}
  }
  const saved=read(key,{})
  const valid=k=>Object.hasOwn(profiles,k)
  const pins=new Set(Array.isArray(saved.ids)?saved.ids.filter(valid):[])
  const ids=Object.keys(profiles).sort((a,b)=>profiles[a][0].localeCompare(profiles[b][0]))
  for(const k of ids)pick.add(new Option(profiles[k][0]+' · '+profiles[k][1],k))
  pick.value=valid(saved.focus)?saved.focus:'panthera-pardus'
  period.add(new Option(t('All years','सभी वर्ष','બધાં વર્ષ'),''))
  for(const y of years)period.add(new Option(y,y))
  if(years.includes(saved.year))period.value=saved.year
  function persist(){
   try{localStorage.setItem(key,JSON.stringify({ids:[...pins],year:period.value,focus:pick.value}))}
   catch{feedback.textContent=t('Session only','केवल इस सत्र में','માત્ર આ સત્રમાં')}
  }
  function detail(root,k,y){
   const row=profiles[k][3][y]
   if(!row){add(root,'p',y+' · '+missing);return}
   const [count,id,page,type,coverage,note]=row
   const line=add(root,'p',y+' · '+closing+' '+count+' · ')
   add(line,'a',id+' · '+type+' p. '+page,sources[id])
   add(line,'small',' · '+coverage.replaceAll('_',' ')+' '+note)
  }
  function story(){
   const k=pick.value,records=profiles[k][3],bars=el('bars40')
   const max=Math.max(1,...Object.values(records).map(r=>r[0]))
   bars.replaceChildren()
   for(const y of years){
    const b=add(bars,'button',y)
    const n=records[y]?.[0]
    add(b,'i','').style.width=((n||0)*100/max)+'%'
    add(b,'span',n??'—')
    b.onclick=()=>{
     for(const btn of bars.children)btn.setAttribute('aria-pressed',String(b===btn))
     el('note40').replaceChildren()
     detail(el('note40'),k,y)
    }
   }
   bars.children[years.indexOf(Object.keys(records).sort().at(-1))].click()
   el('audit41').href='/evidence?species='+k
   el('profile40').href='/species/'+k
   el('pin40').textContent=pins.has(k)?t('Remove','हटाएँ','દૂર કરો'):t('+ Add to dashboard','+ डैशबोर्ड में जोड़ें','+ ડેશબોર્ડમાં ઉમેરો')
  }
  function draw(){
   story()
   const cards=el('cards40')
   cards.replaceChildren()
   for(const k of pins){
    const card=add(cards,'article','')
    add(card,'a',profiles[k][0]+' · '+profiles[k][1],'/species/'+k)
    for(const y of period.value?[period.value]:years)detail(card,k,y)
    add(card,'button',t('Remove','हटाएँ','દૂર કરો')).onclick=()=>{pins.delete(k);persist();draw()}
   }
   el('print40').disabled=el('report40').disabled=!pins.size
  }
  pick.onchange=()=>{persist();story()}
  period.onchange=()=>{persist();draw()}
  el('pin40').onclick=()=>{
   const k=pick.value
   if(pins.has(k))pins.delete(k)
   else pins.add(k)
   persist();draw()
  }
  el('watch40').onclick=()=>{
   const watch=read('vod.watch39',[]),old=pins.size
   if(Array.isArray(watch))for(const k of watch.filter(valid))pins.add(k)
   feedback.textContent=t('Added','जोड़े गए','ઉમેર્યાં')+' · '+(pins.size-old)
   persist();draw()
  }
  el('report40').onclick=()=>{
   const lines=['Vantara Open Data · GZRRC · v4.1','https://vantara-open-data.pages.dev/#desk',
    'Inventory closing counts. Missing rows are unknown. Coverage varies by year. See annual_reports.csv and species_year.csv.']
   for(const card of el('cards40').children){
    lines.push('',card.firstChild.textContent,card.firstChild.href)
    for(const p of card.querySelectorAll('p'))lines.push(p.textContent,p.querySelector('a')?.href||'')
   }
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}))
   a.download='GZRRC-'+(period.value||'all-years')+'.txt'
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }
  el('print40').onclick=()=>{document.body.classList.add('print40');window.print()}
  window.addEventListener('afterprint',()=>document.body.classList.remove('print40'))
  draw();el('load40').hidden=true;el('ready40').hidden=false
  if(['#journey','#desk'].includes(location.hash))el(location.hash.slice(1)).scrollIntoView()
 }
 fetch('/portal.json').then(r=>r.json()).then(start).catch(()=>{el('load40').textContent='Dashboard unavailable. Reload to retry.'})
})()
