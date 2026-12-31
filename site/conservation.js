'use strict'
const dictionary={
 dashboard:'Dashboard|डैशबोर्ड|ડૅશબોર્ડ',
 title:'Global Conservation Atlas|वैश्विक संरक्षण एटलस|વૈશ્વિક સંરક્ષણ એટલસ',
 hub:'Knowledge hub|ज्ञान केंद्र|જ્ઞાન કેન્દ્ર',inventory:'Inventory comparison|सूची तुलना|યાદીની સરખામણી',
 intro:'Explore species observations around the world and compare conservation records for two inventory profiles.|विश्व भर में प्रजातियों के अवलोकन देखें और दो प्रजातियों के संरक्षण रिकॉर्ड की तुलना करें।|વિશ્વભરમાં પ્રજાતિઓનાં અવલોકનો જુઓ અને બે પ્રજાતિઓની સંરક્ષણ નોંધોની સરખામણી કરો.',
 get:'Download data & methods (ZIP)|डेटा और विधियाँ डाउनलोड करें (ZIP)|ડેટા અને પદ્ધતિઓ ડાઉનલોડ કરો (ZIP)',
 choose:'01　Choose two profiles|01　दो प्रोफ़ाइल चुनें|01　બે પ્રોફાઇલ પસંદ કરો',
 search:'Search names|नाम खोजें|નામ શોધો',species:'Species|प्रजाति|પ્રજાતિ',
 world:'02　Observation map|02　अवलोकन मानचित्र|02　અવલોકન નકશો',
 note:'GBIF human observations with coordinates across all years. Records may include repeated sightings, captive or introduced animals. Counts reflect reporting effort and cannot establish native range, abundance or rescue origin.|सभी वर्षों के निर्देशांक वाले GBIF मानव अवलोकन। इनमें एक ही जीव के कई रिकॉर्ड, बंदी या बाहर से लाए गए जानवर शामिल हो सकते हैं। संख्या से प्राकृतिक वितरण, आबादी या बचाव स्थल तय नहीं होता।|બધાં વર્ષોનાં સ્થાન સહિતનાં GBIF માનવ અવલોકનો. એક જીવની અનેક નોંધો, કેદમાં કે બહારથી લાવેલાં પ્રાણીઓ સામેલ હોઈ શકે છે. આ સંખ્યા કુદરતી વિતરણ, વસ્તી કે બચાવ સ્થળ દર્શાવતી નથી.',
 place:'Country or territory|देश या क्षेत्र|દેશ અથવા પ્રદેશ',all:'All countries|सभी देश|બધા દેશ',reset:'Clear selection|चयन हटाएँ|પસંદગી દૂર કરો',
 small:'Small territories may appear only in the list. A dash means no matching record.|छोटे क्षेत्र केवल सूची में दिख सकते हैं। डैश का अर्थ है कोई रिकॉर्ड नहीं मिला।|નાના પ્રદેશો માત્ર યાદીમાં દેખાઈ શકે છે. ડૅશ એટલે મેળ ખાતી નોંધ નથી.',
 compare:'03　Compare observations|03　अवलोकनों की तुलना|03　અવલોકનોની સરખામણી',
 records:'Records|रिकॉर्ड|નોંધો',countries:'Countries and territories|देश और क्षेत्र|દેશ અને પ્રદેશો',
 shared:'Shared countries and territories|साझा देश और क्षेत्र|સામાન્ય દેશ અને પ્રદેશો',
 status:'04　Conservation & regional names|04　संरक्षण और क्षेत्रीय नाम|04　સંરક્ષણ અને પ્રાદેશિક નામ',
 caution:'GBIF categories were retrieved on 30 December 2026. Wikidata cites a separate Red List edition. GBIF can lag behind IUCN updates. A difference alone does not establish a population trend.|GBIF श्रेणियाँ 30 दिसंबर 2026 को देखी गईं। विकिडेटा का रेड लिस्ट संस्करण अलग है। GBIF में नए बदलाव देर से आ सकते हैं। केवल अंतर से आबादी की प्रवृत्ति तय नहीं होती।|GBIF શ્રેણીઓ 30 ડિસેમ્બર 2026ના રોજ મેળવાઈ. વિકિડેટા અલગ રેડ લિસ્ટ આવૃત્તિ દર્શાવે છે. GBIFમાં ફેરફારો મોડા આવી શકે છે. માત્ર તફાવતથી વસ્તીનું વલણ નક્કી થતું નથી.',
 previous:'Wikidata · IUCN|विकिडेटा · IUCN|વિકિડેટા · IUCN',source:'Observation source|अवलोकन स्रोत|અવલોકન સ્રોત',
 map:'Range reference|वितरण संदर्भ|વિતરણ સંદર્ભ',credit:'Independent project · Sources|स्वतंत्र परियोजना · स्रोत|સ્વતંત્ર પ્રોજેક્ટ · સ્રોતો',
 missing:'No records|रिकॉर्ड नहीं|નોંધો નથી',empty:'No match. Try another name.|कोई मेल नहीं। दूसरा नाम खोजें।|મેળ નથી. બીજું નામ શોધો.',
 same:'Select different profiles.|अलग प्रोफ़ाइल चुनें।|અલગ પ્રોફાઇલ પસંદ કરો.',
 fail:'Data unavailable. Reload the page.|डेटा उपलब्ध नहीं। पृष्ठ फिर खोलें।|ડેટા ઉપલબ્ધ નથી. પાનું ફરી ખોલો.',
 LC:'Least Concern|कम चिंता|ઓછી ચિંતા',NT:'Near Threatened|संकट के निकट|જોખમની નજીક',VU:'Vulnerable|असुरक्षित|અસુરક્ષિત',EN:'Endangered|संकटग्रस्त|જોખમગ્રસ્ત',CR:'Critically Endangered|गंभीर संकटग्रस्त|અતિ જોખમગ્રસ્ત',EW:'Extinct in the Wild|प्रकृति में विलुप्त|કુદરતમાં લુપ્ત',EX:'Extinct|विलुप्त|લુપ્ત',DD:'Data Deficient|अपर्याप्त डेटा|અપૂરતો ડેટા',NE:'Not Evaluated|आकलन नहीं हुआ|મૂલ્યાંકન થયું નથી'
}
const $=id=>document.getElementById(id)
const languages=['en','hi','gu']
const url=new URL(location.href)
let saved
try{saved=localStorage.getItem('vod-lang')}catch{}
let lang=url.searchParams.get('lang')||saved||navigator.language.split('-')[0]
if(!languages.includes(lang))lang='en'
const t=k=>dictionary[k].split('|')[languages.indexOf(lang)]
const format=n=>n?Number(n).toLocaleString(lang+'-IN'):'—'
function add(parent,tag,text='',href){
 const el=document.createElement(tag)
 el.textContent=text
 if(href)el.href=href
 parent.append(el)
 return el
}
function svg(parent,tag,attributes,text=''){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag)
 Object.entries(attributes).forEach(([k,v])=>el.setAttribute(k,v))
 el.textContent=text
 parent.append(el)
 return el
}
function translate(){
 document.documentElement.lang=lang
 document.title=t('title')+' · Vantara Open Data'
 $('lang').value=lang
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i))
 try{localStorage.setItem('vod-lang',lang)}catch{}
}
translate()
function start([master,atlas,old,borders,aliases]){
 const rows=master.map(p=>{
  const id=p.series_id, prior=old[id]||{}, now=atlas[id]||{}
  const names={}
  for(const l of ['hi','gu'])names[l]=[...new Set([prior[l],...(aliases[id]?.[l]||[]),...(now.names||[]).filter(n=>n[0]===l).map(n=>n[1])].filter(Boolean))]
  return {id,prior,now,names,name:p.common_name,latin:p.inventory_name,counts:now.counts||{}}
 })
 const pair=['panthera-pardus','panthera-onca'].map((id,i)=>rows.find(r=>r.id===url.searchParams.get('s'+i))||rows.find(r=>r.id===id))
 let active=0,metric='records',country='',codes=[],regions
 const pretty=code=>regions.of(code)||code
 const total=r=>Object.values(r.counts).reduce((s,n)=>s+n,0)
 const title=r=>r.names[lang]?.[0]||r.name
 const colors=['#007160','#a54c12']
 function buttons(id,labels,current,change){
  const box=$(id)
  box.replaceChildren()
  labels.forEach((label,i)=>{
   const btn=add(box,'button',label)
   btn.setAttribute('aria-pressed',i===current)
   btn.onclick=()=>{change(i);box.children[i].focus()}
  })
 }
 function chart(){
  const box=$('bars')
  box.replaceChildren()
  const values=pair.map(r=>metric==='records'?total(r):Object.keys(r.counts).length)
  const max=Math.max(1,...values)
  pair.forEach((r,i)=>{
   add(box,'b',title(r)+' · '+format(values[i]))
  })
  const bars=svg(box,'svg',{viewBox:'0 0 500 58','aria-hidden':true})
  values.forEach((n,i)=>{
   svg(bars,'rect',{x:0,y:6+26*i,width:500,height:16,rx:4,fill:'#ecf0e9'})
   svg(bars,'rect',{x:0,y:6+26*i,width:500*n/max,height:16,rx:4,fill:colors[i]})
  })
  $('difference').textContent=t('shared')+' · '+codes.filter(k=>pair.every(r=>r.counts[k])).length
 }
 function select(code){
  country=code
  $('country').value=code
  $('map').querySelectorAll('path[data-code]').forEach(p=>p.classList.toggle('selected',!!code&&p.dataset.code===code))
  $('table').querySelectorAll('tr[data-code]').forEach(row=>row.classList.toggle('current',row.dataset.code===code))
  $('selection').textContent=[code?pretty(code):t('all'),...pair.map(r=>title(r)+' · '+format(code?r.counts[code]:total(r)))].join('    /    ')
 }
 function map(){
  const layer=$('map'),r=pair[active]
  layer.replaceChildren()
  layer.setAttribute('aria-label',title(r)+' · '+t('world'))
  for(const [code,d] of Object.entries(borders)){
   const value=r.counts[code]
   const level=value?Math.min(5,1+Math.floor(Math.log10(value))):0
   const shape=svg(layer,'path',{d,class:'l'+level,'fill-rule':'evenodd'})
   if(!codes.includes(code))continue
   shape.dataset.code=code
   svg(shape,'title',{},pretty(code)+' · '+format(value))
   shape.onclick=()=>select(code)
  }
  $('legend').replaceChildren()
  ;[t('missing'),'1–9','10–99','100–999','1,000–9,999','10,000+'].forEach((s,i)=>add($('legend'),'span',s).className='l'+i)
  select(country)
 }
 function sources(){
  $('sources').replaceChildren()
  for(const r of pair){
   const {prior,now}=r
   const card=add($('sources'),'div')
   add(add(card,'h3'),'a',r.name,'/species/'+r.id)
   add(card,'i',r.latin)
   for(const [l,label] of [['hi','हिन्दी'],['gu','ગુજરાતી']])add(card,'p',label+' · '+(r.names[l].join(' / ')||'—'))
   const describe=code=>code?code+' · '+t(code):'—'
   if(now.direct){
    const line=add(card,'p')
    add(add(line,'strong'),'a','IUCN · '+now.direct.date+' · '+describe(now.direct.code)+' ↗',now.direct.url)
   }
   const p=add(card,'p','GBIF · ')
   add(p,'strong',describe(now.code))
   const older=add(card,'p',t('previous')+' · '+describe(prior.code))
   if(prior.edition)add(older,'a',' ↗','https://www.wikidata.org/wiki/'+prior.edition)
   if(now.key){
    const base='https://api.gbif.org/v1/species/'+now.key
    add(card,'a',t('source')+' ↗','https://www.gbif.org/occurrence/search?taxon_key='+now.key+'&basis_of_record=HUMAN_OBSERVATION&occurrence_status=present&has_coordinate=true&has_geospatial_issue=false')
    add(card,'a','GBIF ↗',base+'/iucnRedListCategory')
    if(now.names.length)add(card,'a','GBIF · '+t('search')+' ↗',base+'/vernacularNames?limit=500')
   }
   if(prior.id)add(card,'a','Wikidata ↗','https://www.wikidata.org/wiki/'+prior.id)
   if(prior.map)add(card,'a',t('map')+' ↗','https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(prior.map))
  }
 }
 function update(){
  const error=pair.some(r=>!r)?'empty':pair[0]===pair[1]?'same':''
  $('results').hidden=!!error
  $('feedback').textContent=error?t(error):''
  if(error)return
  pair.forEach((r,i)=>url.searchParams.set('s'+i,r.id))
  history.replaceState(null,'',url)
  codes=[...new Set(pair.flatMap(r=>Object.keys(r.counts)))].sort((a,b)=>pretty(a).localeCompare(pretty(b),lang))
  if(!codes.includes(country))country=''
  $('country').replaceChildren(new Option(t('all'),''),...codes.map(c=>new Option(pretty(c),c)))
  buttons('tabs',pair.map(title),active,i=>{active=i;update()})
  buttons('series',[t('records'),t('countries')],metric==='records'?0:1,i=>{metric=i?'countries':'records';update()})
  map()
  chart()
  sources()
  $('table').replaceChildren()
  const table=add($('table'),'table')
  const head=add(add(table,'thead'),'tr')
  for(const label of [t('place'),...pair.map(title)])add(head,'th',label).scope='col'
  const body=add(table,'tbody')
  for(const code of codes){
   const tr=add(body,'tr')
   tr.dataset.code=code
   const th=add(tr,'th')
   th.scope='row'
   add(th,'button',pretty(code)).onclick=()=>{select(code);$('map').scrollIntoView({block:'center'})}
   pair.forEach(r=>add(tr,'td',format(r.counts[code])))
  }
  select(country)
 }
 function render(){
  translate()
  regions=new Intl.DisplayNames([lang],{type:'region'})
  $('choices').replaceChildren()
  for(let i=0;i<2;i++){
   const panel=add($('choices'),'div')
   const search=add(add(panel,'label',t('search')+' '+(i+1)),'input')
   search.type='search'
   const field=add(add(panel,'label',t('species')+' '+(i+1)),'select')
   function filter(){
    const q=search.value.normalize().trim().toLowerCase()
    const list=rows.filter(r=>[r.name,r.latin,r.id,...r.names.hi,...r.names.gu].some(s=>s.normalize().toLowerCase().includes(q)))
    field.replaceChildren(...list.map(r=>new Option(title(r)+' · '+r.latin,r.id)))
    if(list.includes(pair[i]))field.value=pair[i].id
    else pair[i]=list[0]
   }
   search.oninput=()=>{filter();update()}
   field.onchange=()=>{pair[i]=rows.find(r=>r.id===field.value);update()}
   filter()
  }
  update()
  $('loading').hidden=true
  document.querySelector('article').hidden=false
 }
 $('lang').onchange=()=>{lang=$('lang').value;url.searchParams.set('lang',lang);render()}
 $('country').onchange=()=>select($('country').value)
 $('reset').onclick=()=>select('')
 render()
}
Promise.all(['/api/v2.8.0/species_master.json','/records33.json','/knowledge.json','/borders33.json','/aliases34.json'].map(async path=>{
 const response=await fetch(path)
 if(!response.ok)throw Error(path)
 return response.json()
})).then(start).catch(e=>{$('loading').textContent=t('fail');console.error(e)})
