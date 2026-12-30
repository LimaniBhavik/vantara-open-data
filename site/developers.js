;(async()=>{
 const $=id=>document.getElementById(id)
 const get=async url=>{
  const response=await fetch(url)
  if(!response.ok)throw Error(response.status)
  return response
 }
 const manifest=await (await get('/api/v2.7.0/manifest.json')).json()
 const params=new URLSearchParams(location.search)
 const table=$('resource'),format=$('format'),language=$('lang')
 for(const name of Object.keys(manifest.tables).sort())table.add(new Option(name,name))
 table.value='species_master'
 for(const el of [table,format,language]){
  if([...el.options].some(o=>o.value===params.get(el.id)))el.value=params.get(el.id)
  el.onchange=draw
 }
 let current,revision=0
 function draw(){
  revision++
  const t=manifest.tables[table.value],ext=format.value.toLowerCase()
  current=t.formats[ext]
  const url=current.url
  history.replaceState(null,'','?'+new URLSearchParams({resource:table.value,format:format.value,lang:language.value}))
  $('sample').hidden=true
  $('result').textContent=''
  $('stats').textContent=t.rows+' rows · '+t.fields.length+' fields · Key '+t.key+' · '+current.bytes.toLocaleString()+' bytes'
  $('about-data').textContent=t.description
  $('request').textContent='GET '+url
  $('file-link').href=url
  $('file-link').textContent='Download '+format.value+' ↓'
  $('changes').textContent=Object.entries(t.changes).map(([key,value])=>value+' '+key).join(' · ')
  $('sha').textContent=current.sha256
  const py={csv:'import csv, io\nrows = list(csv.DictReader(io.StringIO(raw.decode("utf-8"))))',json:'import json\nrows = json.loads(raw)',parquet:'import io, pyarrow.parquet as pq\nrows = pq.read_table(io.BytesIO(raw)).to_pylist()'}
  const js={json:'const rows = await response.json();\nconsole.table(rows.slice(0, 3));',csv:'const csv = await response.text();\nconsole.log(csv.slice(0, 250));',parquet:'// Pass these bytes to a Parquet reader.\nconst bytes = await response.arrayBuffer();\nconsole.log(bytes.byteLength);'}
  const r={json:'jsonlite::fromJSON(url)',csv:'read.csv(url, colClasses="character", na.strings=NULL, check.names=FALSE)',parquet:'{\n  path <- tempfile()\n  download.file(url, path, mode="wb")\n  arrow::read_parquet(path)\n}'}
  $('code').textContent={
   Python:'from urllib.request import Request, urlopen\nwith urlopen(Request("'+url+'", headers={"User-Agent": "VantaraOpenData/2.7.0"})) as response:\n    raw = response.read()\n'+py[ext]+'\nprint(rows[:3])',
   JavaScript:'const response = await fetch("'+url+'");\nif (!response.ok) throw Error(response.status);\n'+js[ext],
   R:'url <- "'+url+'"\nrows <- '+r[ext]+'\nhead(rows, 3)'
  }[language.value]
  const grid=document.createElement('table')
  for(const [i,row] of [['Field','Type','Meaning'],...t.fields.map(f=>[f.name,f.type,f.description])].entries()){
   const tr=grid.insertRow()
   for(const v of row){
    const cell=document.createElement(i?'td':'th')
    cell.textContent=v;tr.append(cell)
   }
  }
  $('schema').replaceChildren(grid)
  $('origins').textContent=t.source_fields.length?'Evidence fields include '+t.source_fields.join(', ')+'.':'Consult the manifest and data dictionary for derivation and scope.'
 }
 async function action(id,fn){
  const token=revision
  $(id).disabled=true
  try{
   const msg=await fn(token)
   if(token===revision)$('result').textContent=msg
  }catch{if(token===revision)$('result').textContent='Action unavailable. Check your connection or copy the displayed text.'}
  finally{$(id).disabled=false}
 }
 $('try').onclick=()=>action('try',async token=>{
  const rows=await (await get(new URL(manifest.tables[table.value].formats.json.url).pathname)).json()
  if(token===revision){
   $('sample').textContent=JSON.stringify(rows.slice(0,3),null,2)
   $('sample').hidden=false
  }
  return 'First three records from the JSON table'
 })
 $('verify').onclick=()=>action('verify',async()=>{
  const file=current
  const bytes=await (await get(new URL(file.url).pathname)).arrayBuffer()
  const actual=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('')
  return actual===file.sha256?'Verified against the release manifest':'Checksum mismatch. Retry before using this file.'
 })
 for(const id of ['copy-code','copy-url'])$(id).onclick=()=>action(id,async()=>{
  await navigator.clipboard.writeText(id==='copy-url'?current.url:$('code').textContent)
  return 'Copied'
 })
 draw()
})().catch(()=>document.getElementById('stats').textContent='Manifest unavailable. Reload to retry.')
