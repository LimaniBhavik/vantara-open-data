;(async()=>{
 const $=id=>document.getElementById(id)
 const base='/api/v2.8.0/'
 const [m,q]=await Promise.all(['manifest','quality'].map(async name=>(await fetch(base+name+'.json')).json()))
 const make=(parent,tag,t='')=>{
  const el=document.createElement(tag);el.textContent=t;parent.append(el);return el
 }
 function grid(parent,columns,rows){
  parent.replaceChildren()
  const table=make(parent,'table')
  for(const [i,row] of [columns,...rows].entries()){
   const tr=table.insertRow()
   for(const v of row)make(tr,i?'td':'th',v??'—')
  }
 }
 grid($('health'),['Table','Rows','Duplicate keys','Oldest check','Newest check','Undated'],Object.entries(q.tables).map(([k,v])=>[k,v.rows,v.duplicate_keys,v.oldest_check,v.newest_check,v.missing_check_dates]))
 for(const [from,to] of Object.entries(m.joins)){
  const b=make($('joins'),'button',from+' → '+to)
  b.onclick=()=>{
   $('sql').value='SELECT * FROM '+from.split('.')[0]+'\nJOIN '+to.split('.')[0]+' ON '+from+' = '+to
   $('sql').focus()
  }
 }
 const select=$('dbtable')
 for(const name of Object.keys(m.tables).sort())select.add(new Option(name,name))
 select.onchange=()=>{
  $('column').replaceChildren()
  for(const f of m.tables[select.value].fields)$('column').add(new Option(f.name,f.name))
 }
 select.value='rescues';select.onchange()
 $('compose').onclick=()=>{
  const term=$('contains').value.replaceAll("'","''")
  $('sql').value='SELECT * FROM "'+select.value+'"\nWHERE instr(lower("'+$('column').value+'"), lower(\''+term+'\')) > 0'
 }
 $('example').onclick=()=>{$('sql').value="SELECT coalesce(nullif(rescue_country,''),'Unknown') AS country, count(*) AS accounts\nFROM rescues GROUP BY 1 ORDER BY 2 DESC, 1"}
 $('example').click()
 let worker,timer,results
 const status=$('state')
 function start(){
  worker=new Worker('/query.js')
  worker.onerror=()=>{status.textContent='SQLite unavailable. Reload to retry.'}
  worker.onmessage=({data})=>{
   clearTimeout(timer)
   if(data.ready){$('run').disabled=false;status.textContent='Ready · 19 tables';return}
   $('run').disabled=false
   if(data.error){status.textContent=data.error;return}
   results=data
   const {columns,rows}=data
   grid($('results'),columns,rows.slice(0,100))
   status.textContent=rows.length+' rows · Showing up to 100. Downloads include all results.'
   $('csv').disabled=$('json').disabled=false
   const points=rows.slice(0,12)
   if(!points.length||points.some(r=>r[1]==null||String(r[1]).trim()===''||!Number.isFinite(+r[1])||+r[1]<0))return
   const figure=make($('bars'),'figure')
   make(figure,'figcaption',columns[0]+' · '+columns[1])
   const max=Math.max(1,...points.map(r=>+r[1]))
   for(const [key,value] of points){
    const line=make(figure,'div',key+' ')
    const bar=make(line,'meter');bar.max=max;bar.value=+value;bar.setAttribute('aria-label',key)
    line.append(' '+value)
   }
   make(figure,'a','Vantara Open Data · '+m.version).href='https://vantara-open-data.pages.dev/lab'
   $('embed').value=figure.outerHTML
  }
 }
 $('run').onclick=()=>{
  $('results').replaceChildren();$('bars').replaceChildren();$('embed').value=''
  $('run').disabled=$('csv').disabled=$('json').disabled=true
  status.textContent='Running…'
  worker.postMessage($('sql').value)
  timer=setTimeout(()=>{worker.terminate();status.textContent='Time limit reached. Restarting SQLite…';start()},10000)
 }
 for(const ext of ['csv','json'])$(ext).onclick=()=>{
  const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"'
  const text=ext==='csv'?[results.columns,...results.rows].map(row=>row.map(quote).join(',')).join('\r\n'):JSON.stringify(results,null,2)
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:ext==='csv'?'text/csv':'application/json'}))
  a.download='vantara-'+m.version+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 start()
})().catch(()=>document.getElementById('state').textContent='Data unavailable. Reload to retry.')
