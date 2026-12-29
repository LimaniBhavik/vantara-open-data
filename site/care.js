;(async()=>{
 const $=id=>document.getElementById(id)
 const data=await fetch('/assets/explorer.json').then(r=>r.json())
 const titles={feeding:'Diet & portions',weekday_feeding:'Weekly menu',rescues:'Rescue accounts',care_intervals:'Recovery & observation intervals',care:'Care observations',enclosures:'Enclosure sizes'}
 const keys=Object.keys(titles)
 const labels=[...new Set(keys.flatMap(k=>data[k].map(r=>r.species)))].sort()
 const params=new URLSearchParams(location.search)
 const controls=['first','second','units','topic','space']
 $('second').add(new Option('No comparison',''))
 for(const label of labels)for(const id of ['first','second'])$(id).add(new Option(label,label))
 for(const key of keys)$('topic').add(new Option(titles[key],key))
 $('first').value='Leopard';$('second').value='Sloth bear'
 const make=(parent,tag,text='')=>{
  const el=document.createElement(tag);el.textContent=text;parent.append(el);return el
 }
 const clean=v=>v.replaceAll('_',' ')
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
 function area(r){
  const unit=$('units').value
  const factor={'ft²':1,'m²':.09290304,acres:1/43560}[unit]
  const numbers=[...new Set([r.area_low_sqft,r.area_high_sqft].filter(Boolean))]
  return numbers.map(n=>(Number(n)*factor).toLocaleString('en-US',{maximumSignificantDigits:5})).join('–')+' '+unit
 }
 function describe(k,r){
  switch(k){
   case 'feeding':return [r.subject,r.foods,r.frequency||'Schedule unknown',r.portion||'Portion unknown']
   case 'weekday_feeding':return [r.weekday,r.component,r.food,r.portion,r.feeding_id]
   case 'enclosures':return [r.status+' · '+r.space_type,r.subject,r.reported_measurement,'Approx. '+area(r)]
   case 'care':return [r.subject,clean(r.metric),r.value+' '+r.unit]
   case 'rescues':return [r.subject,r.event_date||'Undated','Rescue country · '+(r.rescue_country||'Unknown'),r.return_country&&'Return · '+r.return_country]
   case 'care_intervals':return [r.subject,clean(r.time_type),clean(r.precision)+' '+r.amount+' '+r.unit,r.country,r.rescue_id]
  }
 }
 let report
 function render(){
  const query=new URLSearchParams(controls.map(id=>[id,$(id).value]))
  history.replaceState(null,'','?'+query)
  const selected=[...new Set([$('first').value,$('second').value].filter(Boolean))]
  const grid=$('care-grid');grid.replaceChildren()
  grid.classList.toggle('solo',selected.length===1)
  report=['Vantara Open Data v2.6.0',location.href,'Historical evidence only. No verified complete rehabilitation durations. Group areas do not establish space per animal.']
  let total=0
  for(const label of selected)make(grid,'h2',label)
  for(const k of keys){
   if($('topic').value&&$('topic').value!==k)continue
   const rows=selected.map(label=>data[k].filter(r=>r.species===label&&(k!=='enclosures'||!$('space').value||r.status===$('space').value)))
   const largest=Math.max(1,...rows.flat().map(r=>Number(r.area_high_sqft||r.area_low_sqft||0)))
   const peak=Math.max(1,...rows.map(a=>a.length))
   rows.forEach((group,i)=>{
    total+=group.length
    const box=make(grid,'article')
    const heading=selected[i]+' · '+titles[k]+' ('+group.length+')'
    make(box,'h3',heading);report.push('\n'+heading)
    const meter=make(box,'progress');meter.max=peak;meter.value=group.length;meter.setAttribute('aria-label',heading)
    const list=make(box,'div');list.className='care-list';list.tabIndex=0;list.setAttribute('role','region');list.setAttribute('aria-label',heading)
    const add=text=>{make(list,'p',text);report.push(text)}
    if(!group.length){add('No matching evidence');return}
    if(k==='enclosures')add('Areas may cover shared facilities. Bars compare the upper area bounds across both selections. Conversions use recorded square feet.')
    if(k==='care_intervals')add('Stages may overlap. Observation and treatment periods do not measure a complete stay.')
    function entry(r){
     const lines=describe(k,r).filter(Boolean)
     const card=make(list,'div')
     if(k==='care_intervals'){
      card.className='milestone'
      const event=data.rescues.find(x=>x.record_id===r.rescue_id)
      if(event){
       const text=(event.event_date||'Undated')+' · '+event.record_id+' · '+event.subject
       make(card,'a',text+' ↗').href=event.source_url
       make(card,'small',event.context)
       report.push(text,event.context,event.source_url)
      }
     }
     if(k==='enclosures'){
      const areaBar=make(card,'progress')
      areaBar.max=largest
      areaBar.value=Number(r.area_high_sqft||r.area_low_sqft)
      areaBar.setAttribute('aria-label','Upper area in square feet · '+r.record_id)
     }
     make(card,'b',lines[0])
     make(card,'p',lines.slice(1).join(' · '))
     if(r.context)make(card,'small',r.context)
     const citation=r.record_id+' · '+r.locator
     make(card,'a',citation+' ↗').href=r.source_url
     report.push(lines.join(' · '),r.context||'',citation,r.source_url)
    }
    if(k==='weekday_feeding'){
     for(const day of days){
      const menu=group.filter(r=>r.weekday===day)
      if(menu.length)menu.forEach(entry)
      else add(day+' · Unknown')
     }
    }else group.forEach(entry)
   })
  }
  $('care-status').textContent=total+' linked rows across '+selected.length+' source label'+(selected.length===1?'':'s')
  $('save-care').disabled=false
 }
 for(const id of controls){
  const el=$(id)
  if([...el.options].some(o=>o.value===params.get(id)))el.value=params.get(id)
  el.onchange=render
 }
 $('save-care').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([report.join('\n')],{type:'text/plain;charset=utf-8'}))
  a.download='wildlife-care-v2.6.0.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 $('print-care').onclick=()=>window.print()
 render()
})().catch(()=>document.getElementById('care-status').textContent='Unable to load records. Reload to retry.')
