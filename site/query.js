importScripts('/sqlite.js')
let db
async function start(){
 const SQL=await initSqlJs()
 db=new SQL.Database()
 const base='/api/v2.7.0/'
 const manifest=await (await fetch(base+'manifest.json')).json()
 await Promise.all(Object.keys(manifest.tables).map(async key=>{
  const rows=await (await fetch(base+key+'.json')).json()
  const fields=Object.keys(rows[0])
  db.run('CREATE TABLE "'+key+'" ('+fields.map(f=>'"'+f+'" TEXT').join(',')+')')
  const insert=db.prepare('INSERT INTO "'+key+'" VALUES ('+fields.map(()=>'?').join(',')+')')
  for(const r of rows)insert.run(fields.map(f=>r[f]))
  insert.free()
 }))
 db.run('PRAGMA query_only=ON')
 postMessage({ready:true})
}
onmessage=({data})=>{
 try{
  if(!/^\s*(select|with)\b/i.test(data))throw Error('Use SELECT or WITH.')
  const stmt=db.prepare('SELECT * FROM ('+data.trim().replace(/;$/,'')+') LIMIT 10001')
  try{
   const columns=stmt.getColumnNames(),rows=[]
   while(stmt.step())rows.push(stmt.get())
   if(rows.length>10000)throw Error('Limit results to 10,000 rows.')
   postMessage({columns,rows})
  }finally{stmt.free()}
 }catch(e){postMessage({error:e.message})}
}
start().catch(e=>postMessage({error:e.message}))
