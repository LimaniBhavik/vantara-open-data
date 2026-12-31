'use strict'
const words={
 discovery:'Discovery|खोज|શોધ',share:'Copy collection link|संग्रह लिंक कॉपी करें|સંગ્રહ લિંક કૉપિ કરો',
 privacy:'Links share species, dates and countries only. JSON exports include your labels and notes. Preview files or links before adding them.|लिंक में केवल प्रजाति, समय और देश हैं। JSON में आपके नाम और नोट भी हैं। जोड़ने से पहले जाँचें।|લિંકમાં ફક્ત પ્રજાતિ, સમય અને દેશ છે. JSONમાં તમારા શીર્ષક અને નોંધો પણ છે. ઉમેરતા પહેલાં તપાસો.',
 import:'Import a JSON backup|JSON बैकअप खोलें|JSON બૅકઅપ ખોલો',incoming:'New views|नए चयन|નવી પસંદગીઓ',
 accept:'Add to collections|संग्रह में जोड़ें|સંગ્રહમાં ઉમેરો',invalid:'Invalid collection. No changes made.|अमान्य संग्रह। कोई बदलाव नहीं।|અમાન્ય સંગ્રહ. ફેરફાર થયો નથી.',
 copied:'Link copied|लिंक कॉपी हुआ|લિંક કૉપિ થઈ',manual:'Copy the selected link|चुना लिंक कॉपी करें|પસંદ કરેલી લિંક કૉપિ કરો',all:'All collections|सभी संग्रह|બધા સંગ્રહ',
 title:'Wildlife Research Intelligence|वन्यजीव शोध विश्लेषण|વન્યજીવ સંશોધન વિશ્લેષણ',
 intro:'Follow a species through time, compare two countries and save the evidence for later.|समय के साथ प्रजाति के रिकॉर्ड देखें, दो देशों की तुलना करें और प्रमाण सहेजें।|સમય સાથે પ્રજાતિની નોંધો જુઓ, બે દેશોની સરખામણી કરો અને પુરાવા સાચવો.',
 dashboard:'Dashboard|डैशबोर्ड|ડૅશબોર્ડ',library:'Research library|शोध पुस्तकालय|સંશોધન પુસ્તકાલય',
 timeline:'Species timeline|प्रजाति समयरेखा|પ્રજાતિ સમયરેખા',search:'Search names|नाम खोजें|નામ શોધો',species:'Species|प्रजाति|પ્રજાતિ',
 world:'Global observations|वैश्विक अवलोकन|વૈશ્વિક અવલોકનો',inventory:'GZRRC inventory|GZRRC सूची|GZRRC યાદી',
 effort:'Worldwide GBIF human observations by calendar year. Repeat sightings and reporting effort affect counts. These are not population estimates.|कैलेंडर वर्ष के अनुसार विश्व भर के GBIF अवलोकन। दोहराव और रिपोर्टिंग से संख्या प्रभावित होती है। ये आबादी के अनुमान नहीं हैं।|કૅલેન્ડર વર્ષ પ્રમાણે વિશ્વભરનાં GBIF અવલોકનો. પુનરાવર્તન અને નોંધણીથી સંખ્યા બદલાય છે. આ વસ્તીના અંદાજ નથી.',
 closing:'Closing count by reporting year. A dash means no matching entry. Check the original filing for coverage limits.|रिपोर्ट वर्ष की अंतिम संख्या। डैश का अर्थ प्रविष्टि उपलब्ध नहीं है। सीमाओं के लिए मूल रिपोर्ट देखें।|અહેવાલ વર્ષના અંતની સંખ્યા. ડૅશ એટલે નોંધ નથી. મર્યાદા માટે મૂળ અહેવાલ જુઓ.',
 period:'Select year|वर्ष चुनें|વર્ષ પસંદ કરો',source:'Source ↗|स्रोत ↗|સ્રોત ↗',none:'No matching record|मेल खाता रिकॉर्ड नहीं|મેળ ખાતી નોંધ નથી',
 history:'Conservation history|संरक्षण इतिहास|સંરક્ષણ ઇતિહાસ',
 eventHint:'Selected IUCN milestones only. A missing year does not imply a stable status.|केवल चुने हुए IUCN आकलन। अनुपलब्ध वर्ष का अर्थ स्थिर स्थिति नहीं है।|ફક્ત પસંદ કરેલાં IUCN મૂલ્યાંકનો. વર્ષ ખૂટે તેનો અર્થ સ્થિતિ સ્થિર હતી એવો નથી.',
 snapshot:'Source snapshots|स्रोत रिकॉर्ड|સ્રોતની નોંધો',
 dateNote:'Dates indicate when references were retrieved. Different source categories do not prove a change in status.|तारीखें संदर्भ प्राप्त करने की हैं। स्रोतों में अंतर से स्थिति में बदलाव सिद्ध नहीं होता।|તારીખો સંદર્ભ મેળવ્યાની છે. સ્રોતોમાં તફાવતથી સ્થિતિમાં ફેરફાર સાબિત થતો નથી.',
 countries:'Country comparison|देशों की तुलना|દેશોની સરખામણી',
 countryHint:'GBIF counts cover all years. Rescue and acquisition rows cover all species in the selected countries. One account can include several animals. Zero means no matches here.|GBIF के आँकड़े सभी वर्षों के हैं। बचाव और प्राप्ति की पंक्तियाँ सभी प्रजातियों के लिए हैं। एक विवरण में कई जीव हो सकते हैं। शून्य यानी कोई मेल नहीं।|GBIFના આંકડા બધાં વર્ષોના છે. બચાવ અને પ્રાપ્તિની નોંધો બધી પ્રજાતિઓ માટે છે. એક નોંધમાં અનેક જીવ હોઈ શકે છે. શૂન્ય એટલે કોઈ મેળ નથી.',
 first:'Country A|देश A|દેશ A',second:'Country B|देश B|દેશ B',same:'Choose two different countries.|दो अलग देश चुनें।|બે અલગ દેશ પસંદ કરો.',
 observed:'Profiles with observations|अवलोकन वाली प्रोफ़ाइल|અવલોકન ધરાવતી પ્રોફાઇલ',rescue:'Rescue accounts|बचाव विवरण|બચાવની નોંધો',acquire:'Acquisition rows|प्राप्ति रिकॉर्ड|પ્રાપ્તિની નોંધો',
 sources:'Inspect country records|देश के रिकॉर्ड देखें|દેશની નોંધો જુઓ',
 saved:'Research collections|शोध संग्रह|સંશોધન સંગ્રહ',local:'Save a view with notes on this browser. Export a JSON backup before clearing browser data.|नोट सहित चयन इसी ब्राउज़र में सहेजें। डेटा हटाने से पहले JSON बैकअप लें।|નોંધ સાથે પસંદગી આ બ્રાઉઝરમાં સાચવો. ડેટા કાઢતા પહેલાં JSON બૅકઅપ લો.',
 label:'Collection name|संग्रह का नाम|સંગ્રહનું નામ',notes:'Notes|नोट|નોંધ',save:'Save view|चयन सहेजें|પસંદગી સાચવો',export:'Export JSON|JSON डाउनलोड करें|JSON ડાઉનલોડ કરો',
 open:'Open|खोलें|ખોલો',remove:'Remove|हटाएँ|દૂર કરો',done:'Saved|सहेजा गया|સાચવ્યું',undo:'Undo|पूर्ववत करें|પાછું લાવો',blocked:'Browser storage unavailable. Export a backup.|ब्राउज़र में सहेजना संभव नहीं। बैकअप लें।|બ્રાઉઝરમાં સાચવી શકાતું નથી. બૅકઅપ લો.',
 zip:'Download research dataset|शोध डेटा डाउनलोड करें|સંશોધન ડેટા ડાઉનલોડ કરો',fail:'Unable to load. Reload the page.|पृष्ठ फिर खोलें।|પાનું ફરી ખોલો.',
 LC:'Least Concern|कम चिंता|ઓછી ચિંતા',NT:'Near Threatened|संकट के निकट|જોખમની નજીક',VU:'Vulnerable|असुरक्षित|અસુરક્ષિત',EN:'Endangered|संकटग्रस्त|જોખમગ્રસ્ત',CR:'Critically Endangered|गंभीर संकटग्रस्त|અતિ જોખમગ્રસ્ત',EW:'Extinct in the Wild|प्रकृति में विलुप्त|કુદરતમાં લુપ્ત',DD:'Data Deficient|अपर्याप्त डेटा|અપૂરતો ડેટા',NE:'Not Evaluated|आकलन नहीं हुआ|મૂલ્યાંકન થયું નથી',
}
const $=id=>document.getElementById(id)
const langs=['en','hi','gu']
const url=new URL(location.href)
let saved
try{saved=localStorage.getItem('vod-lang')}catch{}
let lang=url.searchParams.get('lang')||saved||navigator.language.split('-')[0]
if(!langs.includes(lang))lang='en'
const t=k=>words[k].split('|')[langs.indexOf(lang)]
const fmt=n=>n.toLocaleString(lang+'-IN')
function add(parent,tag,text='',href){
 const el=document.createElement(tag)
 el.textContent=text
 if(href)el.href=href
 parent.append(el)
 return el
}
const storage='vantara.collections.35'
const api='/api/v2.8.0/'
async function read(path){
 const res=await fetch(path)
 if(!res.ok)throw Error(path)
 return res.json()
}
function start([profiles,inventory,reports,rescues,transfers,atlas,prior,extra,years,events]){
 const ids=new Map(profiles.map(p=>[p.series_id,p]))
 const regions={IN:'India',ZA:'South Africa',TN:'Tunisia',SK:'Slovakia',MX:'Mexico',BH:'Bahrain',VE:'Venezuela',AE:'United Arab Emirates',LK:'Sri Lanka',AT:'Austria',GY:'Guyana',DE:'Germany',AM:'Armenia',TH:'Thailand',BE:'Belgium',TG:'Togo',JP:'Japan',FR:'France'}
 const counts={}
 for(const row of Object.values(atlas))for(const key of Object.keys(row.counts))counts[key]=(counts[key]||0)+1
 const codes=[...new Set([...Object.keys(regions),...Object.keys(counts)])]
 const searchNames=new Map(profiles.map(p=>{
  const k=p.series_id
  const names=[p.common_name,p.inventory_name,k,prior[k]?.hi,prior[k]?.gu,...(atlas[k]?.names||[]).map(r=>r[1]),...Object.values(extra[k]||{}).flat()]
  return [k,names.filter(Boolean).join(' ').normalize().toLowerCase()]
 }))
 let id=ids.has(url.searchParams.get('species'))?url.searchParams.get('species'):'oryx-leucoryx'
 let mode=years.rows[id]?'world':'inventory',step=mode==='world'?9:4
 let a='IN',b='ZA',region,collection=[]
 try{
  const data=JSON.parse(localStorage.getItem(storage)||'[]')
  if(Array.isArray(data))collection=data.filter(x=>x&&ids.has(x.id)&&codes.includes(x.a)&&codes.includes(x.b)&&['inventory','world'].includes(x.mode)&&Number.isInteger(x.step)&&x.step>=0&&x.step<(x.mode==='world'?10:5)&&typeof x.label==='string'&&typeof x.notes==='string')
 }catch{}
 function timeline(){
  const global=mode==='world'
  const list=global?Array.from({length:10},(_,i)=>{
   const year=2016+i
   return {year,n:years.rows[id]?.[i],source:atlas[id]&&'https://api.gbif.org/v1/occurrence/search?taxonKey='+atlas[id].key+'&year='+year+'&hasCoordinate=true&hasGeospatialIssue=false&occurrenceStatus=PRESENT&basisOfRecord=HUMAN_OBSERVATION&limit=0'}
  }):[...new Set(reports.map(r=>r.year))].sort().map(year=>{
   const row=inventory.find(r=>r.year===year&&r.series_id===id)
   return {year,n:row?.closing?Number(row.closing):undefined,source:row&&reports.find(r=>r.source_id===row.source_id).source_url+'#page='+row.page}
  })
  $('world').setAttribute('aria-pressed',global)
  $('inventory').setAttribute('aria-pressed',!global)
  $('method').textContent=t(global?'effort':'closing')
  $('period').max=list.length-1
  const limit=Math.max(1,...list.map(r=>r.n||0))
  function select(i){
   step=i
   const r=list[i]
   $('period').value=i
   $('period').setAttribute('aria-valuetext',r.year)
   Array.from($('bars').children).forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
   $('point').replaceChildren()
   add($('point'),'strong',r.year+' · '+(r.n===undefined?t('none'):fmt(r.n))+'　')
   if(r.source)add($('point'),'a',t('source'),r.source)
  }
  $('bars').replaceChildren()
  list.forEach((r,i)=>{
   const btn=add($('bars'),'button')
   const label=r.n===undefined?'—':fmt(r.n)
   btn.title=r.year+' · '+label
   btn.setAttribute('aria-label',btn.title)
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
   svg.setAttribute('viewBox','0 0 20 100')
   svg.setAttribute('preserveAspectRatio','none')
   const rect=document.createElementNS(svg.namespaceURI,'rect')
   const height=r.n?Math.max(1,r.n/limit*95):0
   for(const [attr,v] of Object.entries({y:98-height,height,width:20,rx:2}))rect.setAttribute(attr,v)
   svg.append(rect)
   btn.append(svg)
   if(!r.n)add(btn,'b',label)
   add(btn,'span',r.year)
   btn.onclick=()=>select(i)
  })
  $('period').oninput=()=>select(Number($('period').value))
  select(step)
 }
 function historyView(){
  const describe=code=>code+' · '+t(code)
  const entry=(parent,date,text,link)=>{
   const line=add($(parent),'div')
   line.className='entry'
   add(line,'b',date)
   add(line,'a',text+' ↗',link)
  }
  $('events').replaceChildren()
  $('snapshots').replaceChildren()
  for(const [key,year,from,to,source] of events)if(key===id)
   entry('events',year,(from?describe(from)+' → ':'')+describe(to),source)
  const w=prior[id],g=atlas[id]
  if(w?.code)entry('snapshots','Wikidata · '+w.retrieved,describe(w.code),'https://www.wikidata.org/wiki/'+w.id)
  if(g?.code)entry('snapshots','GBIF · 2026-12-30',describe(g.code),'https://api.gbif.org/v1/species/'+g.key+'/iucnRedListCategory')
  for(const block of ['events','snapshots'])if(!$(block).children.length)$(block).textContent=t('none')
 }
 function countries(){
  const box=$('comparison')
  box.replaceChildren()
  $('evidence').replaceChildren()
  $('save').disabled=!id||a===b
  if(a===b){box.textContent=t('same');return}
  const table=add(box,'table')
  const header=add(add(table,'thead'),'tr')
  for(const name of [t('countries'),region.of(a),region.of(b)])add(header,'th',name).scope='col'
  const body=add(table,'tbody')
  function line(label,values){
   const tr=add(body,'tr')
   add(tr,'th',label).scope='row'
   const max=Math.max(1,...values.map(n=>n||0))
   for(const value of values){
    const cell=add(tr,'td',value===undefined?'—':fmt(value))
    if(value!==undefined){
     const bar=add(cell,'progress')
     bar.max=max;bar.value=value;bar.setAttribute('aria-hidden','true')
    }
   }
  }
  if(id)line(ids.get(id).common_name+' · GBIF',[a,b].map(k=>atlas[id]?(atlas[id].counts[k]||0):undefined))
  line(t('observed'),[a,b].map(k=>counts[k]||0))
  for(const [title,rows,field] of [['rescue',rescues,'rescue_country'],['acquire',transfers,'country_of_origin']]){
   line(t(title),[a,b].map(k=>{
    const selected=rows.filter(r=>regions[k]&&r[field]===regions[k])
    for(const r of selected)add($('evidence'),'a',region.of(k)+' · '+r.record_id+' · '+r.species+' ↗',r.source_url).title=r.locator
    return selected.length
   }))
  }
  add($('evidence'),'a','GBIF · '+t('zip'),'/downloads/research-v3.5.zip')
 }
 function show(){
  $('save').disabled=!id||a===b
  $('chart').hidden=$('history').hidden=!id
  $('identity').replaceChildren()
  if(id){
   const p=ids.get(id)
   add($('identity'),'a',p.common_name+' · '+p.inventory_name,'/species/'+id)
   url.searchParams.set('species',id)
   timeline();historyView()
  }else $('identity').textContent=t('none')
  history.replaceState(null,'',url)
  countries()
 }
 function choose(key){
  id=key
  $('query').value=''
  populate()
  mode=years.rows[id]?'world':'inventory'
  step=mode==='world'?9:4
  show()
 }
 function populate(){
  const q=$('query').value.trim().normalize().toLowerCase()
  const list=profiles.filter(p=>searchNames.get(p.series_id).includes(q))
  $('species').replaceChildren(...list.map(p=>new Option(p.common_name+' · '+p.inventory_name,p.series_id)))
  if(list.some(p=>p.series_id===id))$('species').value=id
  else id=$('species').value
 }
 function persist(){
  try{localStorage.setItem(storage,JSON.stringify(collection));return true}
  catch{$('notice').textContent=t('blocked');return false}
 }
 function savedViews(){
  $('share').disabled=$('export').disabled=!collection.length
  $('link').hidden=true
  $('shareGroup').replaceChildren(new Option(t('all'),''),...Array.from(new Set(collection.map(x=>x.label)),l=>new Option(l,l)))
  $('items').replaceChildren()
  for(const [i,x] of collection.entries()){
   const card=add($('items'),'div')
   card.className='entry'
   add(card,'b',x.label+' · '+ids.get(x.id).common_name)
   add(card,'p',t(x.mode)+' · '+(x.mode==='world'?2016+x.step:(2020+x.step)+'–'+(21+x.step))+' · '+region.of(x.a)+' / '+region.of(x.b))
   if(x.notes)add(card,'p',x.notes)
   add(card,'button',t('open')).onclick=()=>{
    id=x.id;mode=x.mode;step=x.step;a=x.a;b=x.b
    $('query').value='';$('label').value=x.label;$('notes').value=x.notes
    render();$('identity').scrollIntoView({block:'center'})
   }
   add(card,'button',t('remove')).onclick=()=>{
    collection.splice(i,1);$('notice').replaceChildren()
    persist();savedViews()
    add($('notice'),'button',t('undo')).onclick=()=>{
     collection.splice(i,0,x);$('notice').replaceChildren();persist();savedViews()
    }
   }
  }
 }
 $('save').onclick=()=>{
  if(!id||a===b)return
  const label=$('label').value.trim()||ids.get(id).common_name
  const view={label,id,mode,step,a,b,notes:$('notes').value}
  const index=collection.findIndex(x=>['label','id','mode','step','a','b'].every(k=>x[k]===view[k]))
  if(index===-1)collection.push(view)
  else collection[index]=view
  if(persist())$('notice').textContent=t('done')+' · '+label
  savedViews()
 }
 $('export').onclick=()=>{
  const views=collection.map(x=>({...x,species:ids.get(x.id).inventory_name,year:(x.mode==='world'?2016:2020)+x.step,profile:ids.get(x.id).profile_url,events:events.filter(r=>r[0]===x.id)}))
  const link=URL.createObjectURL(new Blob([JSON.stringify({version:'3.5',views},null,2)],{type:'application/json'}))
  const el=add(document.body,'a','',link)
  el.download='vantara-collections.json';el.click();el.remove()
  setTimeout(()=>URL.revokeObjectURL(link),30000)
 }
 let pending=[]
 const signature=x=>JSON.stringify([x.id,x.mode,x.step,x.a,x.b])
 function preview(data,shared){
  pending=[]
  $('accept').hidden=true
  $('preview').replaceChildren()
  if(!Array.isArray(data)||!data.length)throw Error()
  const seen=new Set(collection.map(x=>shared?signature(x):JSON.stringify([signature(x),x.label,x.notes])))
  const batch=[]
  for(const x of data){
   if(!x||!ids.has(x.id)||!codes.includes(x.a)||!codes.includes(x.b)||x.a===x.b||
    !['world','inventory'].includes(x.mode)||!Number.isInteger(x.step)||x.step<0||x.step>=(x.mode==='world'?10:5))throw Error()
   const label=shared?ids.get(x.id).common_name:x.label
   const notes=shared?'':x.notes
   if(typeof label!=='string'||label.length>120||typeof notes!=='string'||notes.length>2000)throw Error()
   const key=shared?signature(x):JSON.stringify([signature(x),label,notes])
   if(!seen.has(key))batch.push({id:x.id,mode:x.mode,step:x.step,a:x.a,b:x.b,label,notes})
   seen.add(key)
  }
  pending=batch
  add($('preview'),'b',t('incoming')+' · '+batch.length)
  for(const x of batch){
   const row=add($('preview'),'p',x.label+' · '+ids.get(x.id).common_name+' · '+t(x.mode)+' · '+((x.mode==='world'?2016:2020)+x.step)+' · '+x.a+' / '+x.b)
   if(x.notes)add(row,'span',' · '+x.notes)
  }
  $('accept').hidden=!pending.length
 }
 function invalid(){
  pending=[]
  $('accept').hidden=true
  $('preview').textContent=t('invalid')
 }
 $('accept').onclick=()=>{
  const keys=new Set(collection.map(x=>JSON.stringify([signature(x),x.label,x.notes])))
  for(const x of pending)if(!keys.has(JSON.stringify([signature(x),x.label,x.notes])))collection.push(x)
  pending=[];$('accept').hidden=true;$('preview').replaceChildren()
  if(persist())$('notice').textContent=t('done')
  savedViews()
  url.hash='saved';history.replaceState(null,'',url)
 }
 $('import').onchange=async e=>{
  const file=e.target.files[0]
  if(!file)return
  try{
   if(file.size>5000000)throw Error()
   preview(JSON.parse(await file.text()).views,false)
  }catch{invalid()}
  e.target.value=''
 }
 $('share').onclick=async()=>{
  const group=$('shareGroup').value
  const data=collection.filter(x=>!group||x.label===group).map(x=>[x.id,x.mode,x.step,x.a,x.b])
  const link=new URL('/research',location.origin)
  link.hash='views='+encodeURIComponent(JSON.stringify(data))
  $('link').hidden=false
  $('link').value=link.href
  $('link').select()
  try{await navigator.clipboard.writeText(link.href);$('notice').textContent=t('copied')}
  catch{$('notice').textContent=t('manual')}
 }
 function sharedFragment(){
  if(!location.hash.startsWith('#views='))return
  url.hash=location.hash
  try{
   const data=JSON.parse(decodeURIComponent(location.hash.slice(7)))
   preview(data.map(([id,mode,step,a,b])=>({id,mode,step,a,b})),true)
  }catch{invalid()}
  $('saved').scrollIntoView()
 }
 window.addEventListener('hashchange',sharedFragment)
 function render(){
  document.documentElement.lang=lang
  document.title=t('title')+' · Vantara Open Data'
  region=new Intl.DisplayNames([lang],{type:'region'})
  try{localStorage.setItem('vod-lang',lang)}catch{}
  $('lang').value=lang
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i))
  for(const k of ['a','b']){
   $(k).replaceChildren(...codes.sort((x,y)=>region.of(x).localeCompare(region.of(y),lang)).map(c=>new Option(region.of(c),c)))
   $(k).value=k==='a'?a:b
  }
  $('examples').replaceChildren()
  for(const key of new Set(events.map(r=>r[0])))add($('examples'),'button',ids.get(key).common_name).onclick=()=>choose(key)
  populate();show();savedViews()
  $('loading').hidden=true
  document.querySelector('article').hidden=false
 }
 $('a').onchange=$('b').onchange=()=>{a=$('a').value;b=$('b').value;countries()}
 $('lang').onchange=()=>{lang=$('lang').value;url.searchParams.set('lang',lang);render()}
 $('query').oninput=()=>{populate();show()}
 $('species').onchange=()=>{id=$('species').value;show()}
 for(const k of ['world','inventory'])$(k).onclick=()=>{mode=k;step=k==='world'?9:4;timeline()}
 render()
 if(location.hash==='#saved')$('saved').scrollIntoView()
 sharedFragment()
}
Promise.all([...['species_master','species_year','annual_reports','rescues','transfers'].map(k=>api+k+'.json'),'/records33.json','/knowledge.json','/aliases34.json','/years34.json','/events35.json'].map(read)).then(start).catch(e=>{$('loading').textContent=t('fail');console.error(e)})
