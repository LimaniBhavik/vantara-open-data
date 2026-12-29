;(async()=>{
 const $=id=>document.getElementById(id)
 const dataset=$('dataset'),kind=$('kind'),metric=$('metric'),params=new URLSearchParams(location.search)
 const data=await fetch('/assets/explorer.json').then(r=>r.json())
 const reports=new Map(data.annual_reports.map(r=>[r.source_id,r.source_url]))
 const colors=['#006450','#a44013','#394eac','#79286c']
 let rows,keys,periods,selected,filtered,svg,unit
 const node=(parent,tag,text)=>{
  const n=document.createElement(tag);n.textContent=text;parent.append(n);return n
 }
 for(const s of [dataset,kind,metric])if([...s.options].some(o=>o.value===params.get(s.id)))s.value=params.get(s.id)
 function setup(initial){
  const inventory=dataset.value==='inventory', rescue=dataset.value==='rescues'
  rows=(inventory?data.species_year:data[dataset.value]).map(r=>({...r,
   key:inventory?r.series_id:(rescue?r.rescue_country:r.country_of_origin)||'Unknown',
   period:inventory?r.year:rescue?r.event_date.slice(0,4)||'Undated':r.report_period,
   amount:inventory?Number(r.closing):rescue?1:Number(r.animals),
   source_url:r.source_url||reports.get(r.source_id)}))
  unit=inventory?'Animals at year end':rescue?'Accounts':'Animals acquired'
  keys=[...new Set(rows.map(r=>r.key))].sort()
  periods=[...new Set(rows.map(r=>r.period))].sort()
  metric.disabled=!inventory
  if(!inventory)metric.value='count'
  $('series').replaceChildren()
  const defaults=inventory?['panthera-pardus','axis-axis']:rescue?['India','Tunisia']:['South Africa','Mexico']
  const chosen=initial&&params.has('series')?params.get('series').split(',').filter(k=>keys.includes(k)):defaults
  const labels=new Map(rows.map(r=>[r.key,r.species+' · '+r.key]))
  for(let i=0;i<4;i++){
   const select=node(node($('series'),'label','Series '+(i+1)),'select','')
   if(i)select.add(new Option('None',''))
   for(const key of keys)select.add(new Option(inventory?labels.get(key):key,key))
   select.value=chosen[i]||(i?'':defaults[0]);select.onchange=draw
  }
  draw()
 }
 function draw(){
  selected=[...new Set([...$('series').querySelectorAll('select')].map(s=>s.value).filter(Boolean))]
  filtered=rows.filter(r=>selected.includes(r.key))
  const change=metric.value==='change'
  if(!selected.length)return
  const query=new URLSearchParams({dataset:dataset.value,kind:kind.value,metric:metric.value,series:selected.join(',')})
  history.replaceState(null,'','?'+query)
  $('feedback').textContent=''
  const note={inventory:'Year-end snapshots. The first filing has a date conflict. The last uses CZA figures.',rescues:'One account can cover several animals. Event dates may describe different milestones.',transfers:'Acquisition origin does not establish a rescue location.'}[dataset.value]
  $('warning').textContent=note+' Gaps mean no matching record.'+(change?' Change requires a positive previous count.':'')
  const values=selected.map(k=>periods.map(p=>{
   const a=filtered.filter(r=>r.key===k&&r.period===p)
   return a.length?a.reduce((s,r)=>s+r.amount,0):null
  }))
  const series=change?values.map(v=>v.map((n,i)=>n!==null&&v[i-1]>0?Number(((n/v[i-1]-1)*100).toFixed(1)):null)):values
  const nums=series.flat().filter(v=>v!==null)
  const lo=Math.min(0,...nums),hi=Math.max(1,...nums)
  const x=i=>90+(i+.5)*720/periods.length,y=v=>355-220*(v-lo)/(hi-lo)
  $('plot').replaceChildren()
  svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('viewBox','0 0 860 466');svg.setAttribute('role','img')
  const heading=dataset.selectedOptions[0].text+' · '+(change?'Annual change (%)':unit)
  svg.setAttribute('aria-label',heading);$('plot').append(svg)
  function add(tag,attrs,content){
   const n=document.createElementNS(svg.namespaceURI,tag)
   for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v)
   if(content!==undefined)n.textContent=content
   svg.append(n);return n
  }
  const text=(x,y,t,size=14,fill='#123e31',anchor='start')=>add('text',{x,y,fill,'font-size':size,'font-family':'Arial','text-anchor':anchor},t)
  add('rect',{width:860,height:466,fill:'#f5f9f3'})
  text(24,33,heading,23)
  selected.forEach((k,i)=>text(24+i%2*415,65+Math.floor(i/2)*24,(i+1)+'  '+k,15,colors[i]))
  const heat=kind.value==='Heatmap'
  if(!heat)for(const v of new Set([hi,lo,0,(hi+lo)/2])){
   add('line',{x1:90,x2:810,y1:y(v),y2:y(v),stroke:v?'#c2d3cb':'#53675d'})
   text(80,y(v)+5,+v.toFixed(1),13,'#123e31','end')
  }
  periods.forEach((p,i)=>text(x(i),383,p,14,'#123e31','middle'))
  series.forEach((line,j)=>{
   const color=colors[j],width=95/selected.length
   if(heat)text(60,161+j*54,j+1,17,color)
   line.forEach((v,i)=>{
    if(v===null)return
    const a=x(i),b=y(v),prev=line[i-1]
    if(heat){
     add('rect',{x:a-48,y:135+j*54,width:96,height:44,fill:v<0?'#bd5112':color,opacity:.08+.44*Math.abs(v)/Math.max(hi,-lo)})
     text(a,162+j*54,v,15,'#111','middle')
    }else if(kind.value==='Bar'){
     add('rect',{x:a-47+j*width,y:Math.min(y(0),b),width:width-3,height:Math.max(1,Math.abs(b-y(0))),fill:color})
    }else{
     if(prev!=null&&kind.value!=='Scatter'){
      if(kind.value==='Area')add('polygon',{points:[[x(i-1),y(0)],[x(i-1),y(prev)],[a,b],[a,y(0)]].join(' '),fill:color,opacity:.16})
      add('line',{x1:x(i-1),x2:a,y1:y(prev),y2:b,stroke:color,'stroke-width':3})
     }
     add('circle',{cx:a,cy:b,r:5,fill:color})
    }
    const tip=document.createElementNS(svg.namespaceURI,'title')
    tip.textContent=selected[j]+' · '+periods[i]+' · '+v
    svg.lastChild.append(tip)
   })
  })
  if(!nums.length)text(430,240,'No comparable values for this selection',18,'#123e31','middle')
  text(24,417,note,14)
  text(24,444,'Vantara Open Data v2.6.0 · '+(dataset.value==='inventory'?'species_year':dataset.value)+'.csv · Gaps are unknown · vantara-open-data.pages.dev/studio',13)
  $('values').replaceChildren()
  const table=node($('values'),'table','')
  const head=node(table,'tr','')
  for(const h of ['Series',...periods])node(head,'th',h).scope='col'
  series.forEach((values,i)=>{
   const row=node(table,'tr','')
   node(row,'th',selected[i]).scope='row'
   for(const v of values)node(row,'td',v===null?'—':v+(change?'%':''))
  })
  $('proof').replaceChildren()
  filtered.forEach(r=>{
   const a=node($('proof'),'a',r.key+' · '+r.period+' · '+r.amount+' · '+r.record_id+' · '+r.locator+' ↗')
   a.href=r.source_url
  })
  filtered=filtered.map(r=>({...r,release:'2.6.0',measure:metric.value,chart_value:series[selected.indexOf(r.key)][periods.indexOf(r.period)],chart_url:location.href}))
 }
 function save(blob,type){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download='vantara-'+dataset.value+'-2.6.0.'+type;a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 $('actions').onclick=async e=>{
  if(e.target.tagName!=='BUTTON')return
  const type=e.target.textContent.toLowerCase()
  try{
   if(type==='fullscreen')return await (document.fullscreenElement?document.exitFullscreen():$('studio').requestFullscreen())
   if(type==='copy link'){await navigator.clipboard.writeText(location.href);$('feedback').textContent='Link copied';return}
   if(type==='json')return save(new Blob([JSON.stringify(filtered,null,2)],{type:'application/json'}),type)
   if(type==='csv'){
    const fields=Object.keys(filtered[0])
    const csv=[fields.join(','),...filtered.map(r=>fields.map(f=>'"'+String(r[f]??'').replaceAll('"','""')+'"').join(','))].join('\r\n')
    return save(new Blob([csv],{type:'text/csv'}),type)
   }
   const copy=svg.cloneNode(true)
   copy.setAttribute('width',1720);copy.setAttribute('height',932)
   const xml=new XMLSerializer().serializeToString(copy)
   if(type==='svg')return save(new Blob([xml],{type:'image/svg+xml'}),type)
   const image=new Image();image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)
   await image.decode()
   const canvas=document.createElement('canvas');canvas.width=1720;canvas.height=932
   canvas.getContext('2d').drawImage(image,0,0)
   canvas.toBlob(blob=>save(blob,type))
  }catch{$('feedback').textContent='Could not complete this action. The current link is in the address bar.'}
 }
 dataset.onchange=()=>setup(false);kind.onchange=metric.onchange=draw;setup(true)
})().catch(()=>document.getElementById('warning').textContent='Data unavailable. Reload to retry.')
