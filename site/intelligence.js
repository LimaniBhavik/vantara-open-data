'use strict'
const strings={
 title:'Conservation Intelligence|संरक्षण विश्लेषण|સંરક્ષણ વિશ્લેષણ',
 intro:'Select a conservation category to explore global observations and find the evidence for each species.|वैश्विक अवलोकन और प्रजाति के प्रमाण देखने के लिए संरक्षण श्रेणी चुनें।|વૈશ્વિક અવલોકનો અને પ્રજાતિના પુરાવા જોવા સંરક્ષણ શ્રેણી પસંદ કરો.',
 atlas:'Compare species|प्रजातियों की तुलना|પ્રજાતિઓની સરખામણી',
 library:'Research library|शोध पुस्तकालय|સંશોધન પુસ્તકાલય',
 list:'Species research|प्रजाति शोध|પ્રજાતિ સંશોધન',
 categories:'Conservation categories|संरक्षण श्रेणियाँ|સંરક્ષણ શ્રેણીઓ',
 rule:'Inventory profiles by GBIF category, 30 Dec 2026. A dated IUCN update takes precedence for Arabian oryx. Threatened includes VU, EN and CR.|30 दिसंबर 2026 की GBIF श्रेणियाँ। अरबी ओरिक्स के लिए IUCN का नया आकलन लिया है। जोखिम समूह में VU, EN और CR हैं।|30 ડિસેમ્બર 2026ની GBIF શ્રેણીઓ. અરેબિયન ઓરિક્સ માટે IUCNનું નવું મૂલ્યાંકન લીધું છે. જોખમ જૂથમાં VU, EN અને CR છે.',
 search:'Search names|नाम खोजें|નામ શોધો',group:'Group|समूह|જૂથ',reset:'Reset|रीसेट|રીસેટ',
 heat:'Observation heatmap · all years|अवलोकन मानचित्र · सभी वर्ष|અવલોકન નકશો · બધાં વર્ષો',
 note:'Country totals include repeat sightings and potentially captive animals. They do not establish native range or rescue origin. Select a country to narrow the species list below.|देश के कुल में दोहराए गए अवलोकन और बंदी जानवर भी हो सकते हैं। ये प्राकृतिक वितरण या बचाव का स्थान नहीं बताते। नीचे की सूची के लिए देश चुनें।|દેશના કુલમાં પુનરાવર્તિત અવલોકનો અને કેદમાં રહેલાં પ્રાણીઓ હોઈ શકે છે. આ કુદરતી વિતરણ કે બચાવ સ્થળ દર્શાવતું નથી. નીચેની યાદી માટે દેશ પસંદ કરો.',
 country:'Country · filters species list only|देश · केवल सूची के लिए|દેશ · ફક્ત યાદી માટે',
 trend:'Global observations · 2016–2025|वैश्विक अवलोकन · 2016–2025|વૈશ્વિક અવલોકનો · 2016–2025',
 effort:'Annual GBIF human observations with coordinates, worldwide. Changes in reporting effort affect totals. These are not population estimates.|दुनिया भर के निर्देशांक सहित वार्षिक GBIF मानव अवलोकन। रिपोर्टिंग में बदलाव से कुल प्रभावित होता है। ये आबादी के अनुमान नहीं हैं।|વિશ્વભરનાં સ્થાન સહિતનાં વાર્ષિક GBIF માનવ અવલોકનો. નોંધણીમાં ફેરફારથી કુલ બદલાય છે. આ વસ્તીના અંદાજ નથી.',
 coverage:'Profiles checked for annual data|वार्षिक डेटा के लिए जाँची प्रोफ़ाइल|વાર્ષિક ડેટા માટે તપાસેલી પ્રોફાઇલ',
 download:'Download global series (CSV)|वैश्विक आँकड़े डाउनलोड करें (CSV)|વૈશ્વિક આંકડા ડાઉનલોડ કરો (CSV)',
 monitor:'Source monitoring|स्रोत निगरानी|સ્રોતોની દેખરેખ',
 watch:'The daily monitor checks five threatened profiles at a time. Differences require review. Published records stay fixed. The annual listing checked on 31 Dec 2026 ended at 2024–25.|दैनिक निगरानी में जोखिम वाली पाँच प्रजातियों की बारी से जाँच होती है। अंतर की समीक्षा होती है। प्रकाशित रिकॉर्ड स्थिर हैं। 31 दिसंबर 2026 को सूची की नवीनतम रिपोर्ट 2024–25 थी।|દરરોજ જોખમવાળી પાંચ પ્રજાતિઓની વારાફરતી તપાસ થાય છે. તફાવતની સમીક્ષા થાય છે. પ્રકાશિત નોંધો સ્થિર છે. 31 ડિસેમ્બર 2026એ યાદીનો છેલ્લો અહેવાલ 2024–25 હતો.',
 report:'Annual reports ↗|वार्षिक रिपोर्ट ↗|વાર્ષિક અહેવાલો ↗',quality:'Data quality|डेटा गुणवत्ता|ડેટા ગુણવત્તા',
 all:'All|सभी|બધા',threat:'Threatened|जोखिम समूह|જોખમ જૂથ',missing:'No category|श्रेणी उपलब्ध नहीं|શ્રેણી ઉપલબ્ધ નથી',
 LC:'Least Concern|कम चिंता|ઓછી ચિંતા',NT:'Near Threatened|संकट के निकट|જોખમની નજીક',VU:'Vulnerable|असुरक्षित|અસુરક્ષિત',EN:'Endangered|संकटग्रस्त|જોખમગ્રસ્ત',CR:'Critically Endangered|गंभीर संकटग्रस्त|અતિ જોખમગ્રસ્ત',EW:'Extinct in the Wild|प्रकृति में विलुप्त|કુદરતમાં લુપ્ત',DD:'Data Deficient|अपर्याप्त डेटा|અપૂરતો ડેટા',NE:'Not Evaluated|आकलन नहीं हुआ|મૂલ્યાંકન થયું નથી',
 profiles:'Profiles|प्रोफ़ाइल|પ્રોફાઇલ',records:'Records|रिकॉर्ड|નોંધો',none:'No records|रिकॉर्ड नहीं|નોંધો નથી',
 matched:'Matched|मेल मिला|મેળ થયો',review:'Review|समीक्षा करें|સમીક્ષા કરો',unavailable:'Unavailable|अनुपलब्ध|અનુપલબ્ધ',
 prev:'Previous|पिछला|અગાઉનું',next:'Next|अगला|આગળ',fail:'Unable to load. Retry.|फिर प्रयास करें।|ફરી પ્રયાસ કરો.'
}
const $=id=>document.getElementById(id)
const langs=['en','hi','gu']
const url=new URL(location.href)
let saved
try{saved=localStorage.getItem('vod-lang')}catch{}
let lang=url.searchParams.get('lang')||saved||navigator.language.split('-')[0]
if(!langs.includes(lang))lang='en'
const t=k=>strings[k].split('|')[langs.indexOf(lang)]
const fmt=n=>n.toLocaleString(lang+'-IN')
function add(parent,tag,text='',href){
 const el=document.createElement(tag)
 el.textContent=text
 if(href)el.href=href
 parent.append(el)
 return el
}
function start([master,atlas,prior,extra,historyData,borders]){
 const years=historyData.rows
 const rows=master.map(p=>{
  const id=p.series_id,a=atlas[id]||{},w=prior[id]||{}
  const names=[...new Set([w.hi,w.gu,...(a.names||[]).map(n=>n[1]),...Object.values(extra[id]||{}).flat()].filter(Boolean))]
  return {id,names,p,a,w,category:a.direct?.code||a.code||'missing',search:[id,p.common_name,p.inventory_name,...names].join(' ').normalize().toLowerCase()}
 })
 const keys=['all','threat','CR','EN','VU','NT','LC','EW','DD','NE','missing']
 const inCategory=(r,k)=>k==='all'||r.category===k||(k==='threat'&&['VU','EN','CR'].includes(r.category))
 let category=keys.includes(url.searchParams.get('category'))?url.searchParams.get('category'):'threat'
 let selected=[],totals={},offset=0,region,feed=historyData.snapshot,places
 const groups=[...new Set(master.map(p=>p.report_group))].sort()
 function research(){
  const code=$('country').value
  $('map').querySelectorAll('path[data-code]').forEach(p=>p.classList.toggle('selected',p.dataset.code===code))
  const list=selected.filter(r=>!code||r.a.counts?.[code])
  const n=code?totals[code]:Object.values(totals).reduce((a,b)=>a+b,0)
  $('selection').textContent=(code?region.of(code):t('all'))+' · '+t('records')+' '+fmt(n)
  $('range').textContent=t('profiles')+' · '+(list.length?(offset+1)+'–'+Math.min(list.length,offset+10)+' / '+list.length:'0')
  $('rows').replaceChildren()
  for(const r of list.slice(offset,offset+10)){
   const card=add($('rows'),'article')
   const name=add(card,'div')
   add(name,'a',r.p.common_name,'/species/'+r.id)
   add(name,'i',r.p.inventory_name)
   add(card,'strong',r.category==='missing'?'—':r.category)
   if(r.names.length)add(card,'div',r.names.join(' · '))
   const links=add(card,'div')
   add(links,'a',t('atlas'),'/conservation?s0='+r.id+(r.id==='panthera-onca'?'&s1=panthera-pardus':''))
   if(r.a.direct)add(links,'a','IUCN ↗',r.a.direct.url)
   if(r.a.key)add(links,'a','GBIF ↗','https://api.gbif.org/v1/species/'+r.a.key+'/iucnRedListCategory')
   if(r.w.id)add(links,'a','Wikidata ↗','https://www.wikidata.org/wiki/'+r.w.id)
   if(code)add(links,'b',fmt(r.a.counts[code])+' · '+region.of(code))
  }
  $('prev').disabled=offset===0
  $('next').disabled=offset+10>=list.length
 }
 function map(){
  totals={}
  for(const r of selected)for(const [k,n] of Object.entries(r.a.counts||{}))totals[k]=(totals[k]||0)+n
  const country=$('country').value
  places=Object.keys(totals).sort((a,b)=>totals[b]-totals[a])
  $('country').replaceChildren(new Option(t('all'),''),...places.map(c=>new Option(region.of(c)+' · '+fmt(totals[c]),c)))
  if(totals[country])$('country').value=country
  $('map').replaceChildren()
  $('map').setAttribute('aria-label',t('heat'))
  for(const [iso,d] of Object.entries(borders)){
   const n=totals[iso]
   const path=document.createElementNS('http://www.w3.org/2000/svg','path')
   path.setAttribute('d',d)
   path.setAttribute('fill-rule','evenodd')
   path.setAttribute('class','l'+(n?Math.min(5,1+Math.floor(Math.log10(n))):0))
   if(n){
    path.dataset.code=iso
    const title=document.createElementNS(path.namespaceURI,'title')
    title.textContent=region.of(iso)+' · '+fmt(n)
    path.append(title)
    path.onclick=()=>{$('country').value=iso;offset=0;research()}
   }
   $('map').append(path)
  }
  $('legend').replaceChildren()
  ;[t('none'),'1–9','10–99','100–999','1,000–9,999','10,000+'].forEach((s,i)=>add($('legend'),'span',s).className='l'+i)
 }
 function trend(){
  const eligible=selected.filter(r=>years[r.id])
  const series=Array.from({length:10},(_,i)=>eligible.reduce((sum,r)=>sum+years[r.id][i],0))
  const max=Math.max(1,...series)
  $('annual').replaceChildren()
  series.forEach((count,i)=>{
   const row=add($('annual'),'div')
   add(row,'span',2016+i)
   const bar=add(row,'progress')
   bar.setAttribute('aria-label',String(2016+i))
   bar.max=max
   bar.value=count
   add(row,'b',eligible.length?fmt(count):'—')
  })
  $('coverage').textContent=t('coverage')+' · '+eligible.length+' / '+selected.length
  $('download').disabled=!eligible.length
  $('download').onclick=()=>{
   const lines=['series_id,gbif_key,year,worldwide_records,source_url']
   for(const r of eligible)years[r.id].forEach((n,i)=>{
    lines.push([r.id,r.a.key,i+2016,n,'https://api.gbif.org/v1/occurrence/search?taxonKey='+r.a.key+'&year='+(2016+i)+'&hasCoordinate=true&hasGeospatialIssue=false&occurrenceStatus=PRESENT&basisOfRecord=HUMAN_OBSERVATION&limit=0'].join(','))
   })
   const href=URL.createObjectURL(new Blob([lines.join('\n')+'\n'],{type:'text/csv'}))
   const a=add(document.body,'a','',href)
   a.download='gbif-'+category+'-2016-2025.csv'
   a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),30000)
  }
 }
 function update(){
  offset=0
  const term=$('query').value.trim().normalize().toLowerCase()
  const base=rows.filter(r=>r.search.includes(term)&&(!$('group').value||r.p.report_group===$('group').value))
  $('categories').replaceChildren()
  for(const key of keys){
   const n=base.filter(r=>inCategory(r,key)).length
   const button=add($('categories'),'button')
   button.dataset.key=key
   button.setAttribute('aria-pressed',key===category)
   add(button,'span',(key.length===2?key+' · ':'')+t(key))
   add(button,'strong',n)
   const bar=add(button,'progress')
   bar.max=base.length||1;bar.value=n;bar.setAttribute('aria-hidden','true')
   button.onclick=()=>{category=key;$('country').value='';update();$('categories').querySelector('[aria-pressed=true]').focus()}
  }
  selected=base.filter(r=>inCategory(r,category))
  $('summary').textContent=t(category)+' · '+selected.length+' / '+base.length
  url.searchParams.set('category',category)
  history.replaceState(null,'',url)
  map();trend();research()
 }
 function monitor(){
  const panel=$('checks')
  panel.replaceChildren()
  if(!feed?.conservation?.length){panel.textContent=t('unavailable');return}
  add(panel,'time',feed.checked_at)
  for(const check of feed.conservation){
   const r=rows.find(x=>x.id===check.id)
   if(r?.a.key&&['matched','review','unavailable'].includes(check.state))
    add(panel,'a',r.p.inventory_name+' · '+t(check.state)+' '+(check.code||''),'https://api.gbif.org/v1/species/'+r.a.key+'/iucnRedListCategory')
  }
 }
 function render(){
  document.documentElement.lang=lang
  document.title=t('title')+' · Vantara Open Data'
  region=new Intl.DisplayNames([lang],{type:'region'})
  try{localStorage.setItem('vod-lang',lang)}catch{}
  $('lang').value=lang
  const group=$('group').value
  $('group').replaceChildren(new Option(t('all'),''),...groups.map(g=>new Option(g,g)))
  $('group').value=group
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i))
  update();monitor()
  $('loading').hidden=true
  document.querySelector('article').hidden=false
 }
 $('lang').onchange=()=>{lang=$('lang').value;url.searchParams.set('lang',lang);render()}
 $('query').oninput=$('group').onchange=()=>{category='all';$('country').value='';update()}
 $('reset').onclick=()=>{$('country').value=$('query').value=$('group').value='';category='threat';update()}
 $('country').onchange=()=>{offset=0;research()}
 $('prev').onclick=()=>{offset-=10;research();$('research').scrollIntoView()}
 $('next').onclick=()=>{offset+=10;research();$('research').scrollIntoView()}
 render()
 read('https://raw.githubusercontent.com/LimaniBhavik/vantara-open-data/main/monitor/latest.json').then(data=>{if(data.conservation?.length && data.checked_at>feed.checked_at)feed=data;monitor()}).catch(monitor)
}
async function read(path){
 const response=await fetch(path)
 if(!response.ok)throw Error(path)
 return response.json()
}
Promise.all(['/api/v2.8.0/species_master.json','/records33.json','/knowledge.json','/aliases34.json','/years34.json','/borders33.json'].map(read)).then(start).catch(e=>{$('loading').textContent=t('fail');console.error(e)})
