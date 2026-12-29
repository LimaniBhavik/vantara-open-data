;(()=>{
 const root=document.querySelector('#library')
 const query=root.querySelector('#query'),type=root.querySelector('#type')
 const params=new URLSearchParams(location.search)
 const docs=[...root.querySelectorAll('article')].map(card=>{
  const ref=JSON.parse(card.dataset.ref)
  return {card,ref,year:ref.doi?ref.date.slice(0,4):ref.date,text:(card.textContent+' '+card.dataset.tags).toLowerCase()}
 })
 const years=['',...new Set(docs.map(d=>d.year).sort())]
 let year=years.includes(params.get('year'))?params.get('year'):''
 query.value=params.get('q')||''
 type.value=params.get('type')||''
 const tabs=years.map(y=>{
  const button=document.createElement('button')
  button.textContent=(y||'All')+' · '+docs.filter(d=>!y||d.year===y).length
  button.onclick=()=>{year=y;filter()}
  root.querySelector('#timeline').append(button)
  return button
 })
 function filter(){
  const terms=query.value.toLowerCase().trim().split(/\s+/)
  let count=0
  for(const doc of docs){
   doc.card.hidden=!!((type.value&&type.value!==doc.ref.group)||(year&&year!==doc.year)||!terms.every(t=>doc.text.includes(t)))
   if(!doc.card.hidden)count++
  }
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(year===years[i])))
  root.querySelector('output').textContent=count+' of '+docs.length+' documents'
  root.querySelectorAll('button[data-format]').forEach(b=>b.disabled=!count)
  root.querySelector('.shelf').scrollTop=0
  history.replaceState(null,'','?'+new URLSearchParams({q:query.value,type:type.value,year}))
 }
 function cite(r,format){
  const paper=!!r.doi
  if(format==='ris')return ['TY  - '+(paper?'JOUR':'RPRT'),'TI  - '+r.title,...r.authors.map(a=>'AU  - '+a),
   ...(paper?['JO  - '+r.publisher,'PY  - '+r.date.slice(0,4),'DA  - '+r.date.replaceAll('-','/'),'DO  - '+r.doi]:['PB  - '+r.publisher,'N1  - Reporting period '+r.date]),
   'UR  - '+r.url,'ER  - '].join('\r\n')+'\r\n'
  const fields={title:r.title,author:paper?r.authors.join(' and '):'{'+r.publisher+'}',url:r.url}
  if(paper)Object.assign(fields,{journal:r.publisher,year:r.date.slice(0,4),doi:r.doi})
  else Object.assign(fields,{howpublished:r.publisher,note:'Reporting period '+r.date})
  return '@'+(paper?'article':'misc')+'{Vantara'+r.key+',\n'+Object.entries(fields).map(([k,v])=>'  '+k+' = {'+(k==='url'?v:v.replace(/([&%_#])/g,'\\$1'))+'}').join(',\n')+'\n}\n'
 }
 root.addEventListener('click',e=>{
  const format=e.target.dataset.format
  if(!format)return
  const card=e.target.closest('article')
  const items=docs.filter(d=>card?d.card===card:!d.card.hidden)
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([items.map(d=>cite(d.ref,format)).join('\r\n')],{type:'text/plain;charset=utf-8'}))
  link.download='vantara-'+(card?items[0].ref.key:'library')+'.'+format
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 })
 query.oninput=type.onchange=filter
 filter()
})()
