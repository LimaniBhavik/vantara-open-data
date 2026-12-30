'use strict'
const words = {
 atlas:'Conservation atlas|संरक्षण एटलस|સંરક્ષણ એટલસ',
 title:'Wildlife Knowledge Hub|वन्यजीव ज्ञान केंद्र|વન્યજીવ જ્ઞાન કેન્દ્ર',
 intro:'Explore local names, distribution maps and historical conservation assessments. Follow each country record to its source.|स्थानीय नाम, वितरण मानचित्र और पुराने संरक्षण आकलन देखें। हर देश के रिकॉर्ड का स्रोत खोलें।|સ્થાનિક નામો, વિતરણ નકશા અને અગાઉનાં સંરક્ષણ મૂલ્યાંકનો જુઓ. દરેક દેશની નોંધનો સ્રોત ખોલો.',
 library:'Research library|शोध पुस्तकालय|સંશોધન પુસ્તકાલય',
 compare:'Compare species|प्रजातियों की तुलना|પ્રજાતિઓની સરખામણી',
 country:'Country dashboards|देशवार डैशबोर्ड|દેશવાર ડૅશબોર્ડ',
 choose:'Country|देश|દેશ',
 limits:'Select a category to inspect its records. Counts refer to accounts or acquisition rows, not animals. Roles overlap. Zero means no matching record in this release. Rescue locations do not establish native range.|श्रेणी चुनकर रिकॉर्ड देखें। संख्या विवरणों या प्राप्ति की पंक्तियों की है, जानवरों की नहीं। एक विवरण कई श्रेणियों में आ सकता है। शून्य का अर्थ इस संस्करण में कोई मेल नहीं है। बचाव स्थल से प्राकृतिक वितरण तय नहीं होता।|શ્રેણી પસંદ કરીને નોંધો જુઓ. સંખ્યા નોંધોની છે, પ્રાણીઓની નહીં. એક નોંધ અનેક શ્રેણીમાં હોઈ શકે છે. શૂન્ય એટલે આ આવૃત્તિમાં કોઈ મેળ નથી. બચાવ સ્થળથી કુદરતી વિતરણ નક્કી થતું નથી.',
 species:'Species directory|प्रजाति सूची|પ્રજાતિ સૂચિ',
 note:'Regional labels and map links come from matching scientific names on Wikidata. Map dates and scope vary. Status refers to the cited Red List edition and may have changed. A dash indicates missing evidence.|क्षेत्रीय नाम और मानचित्र विकिडेटा पर वैज्ञानिक नाम से मिलाए गए हैं। नक्शों की तिथि और दायरा अलग हैं। स्थिति दिए गए रेड लिस्ट संस्करण की है और बदल सकती है। डैश का अर्थ है प्रमाण उपलब्ध नहीं है।|પ્રાદેશિક નામો અને નકશા વિકિડેટા પર વૈજ્ઞાનિક નામથી મેળવ્યા છે. નકશાની તારીખ અને વ્યાપ અલગ હોઈ શકે છે. સ્થિતિ દર્શાવેલી રેડ લિસ્ટ આવૃત્તિની છે અને બદલાઈ શકે છે. ડૅશ એટલે પુરાવા ઉપલબ્ધ નથી.',
 query:'Search by name|नाम से खोजें|નામથી શોધો',filter:'Evidence|प्रमाण|પુરાવા',
 rangeText:'Range summaries|वितरण सारांश|વિતરણ સારાંશ',
 all:'All profiles|सभी प्रोफ़ाइल|બધી પ્રોફાઇલ',map:'Distribution map|वितरण मानचित्र|વિતરણ નકશો',
 code:'Conservation status|संरक्षण स्थिति|સંરક્ષણ સ્થિતિ',
 rescue_country:'Rescue accounts|बचाव विवरण|બચાવની નોંધો',transfer_from:'Transfer origins|स्थानांतरण का मूल|સ્થળાંતરનું મૂળ',
 return_country:'Return destinations|वापसी का देश|પરત મોકલવાનો દેશ',country_of_origin:'Acquisition records|प्राप्ति रिकॉर्ड|પ્રાપ્તિની નોંધો',
 prev:'Previous|पिछला|અગાઉનું',next:'Next|अगला|આગળ',
 download:'Download evidence (JSON)|प्रमाण डाउनलोड करें (JSON)|પુરાવા ડાઉનલોડ કરો (JSON)',
 sources:'Independent project · Sources|स्वतंत्र परियोजना · स्रोत|સ્વતંત્ર પ્રોજેક્ટ · સ્રોતો',
 fail:'Unable to load data. Reload the page.|डेटा उपलब्ध नहीं है। पृष्ठ फिर खोलें।|ડેટા ઉપલબ્ધ નથી. પાનું ફરી ખોલો.',
 LC:'Least concern|कम चिंता|ઓછી ચિંતા',NT:'Near threatened|संकट के निकट|જોખમની નજીક',
 VU:'Vulnerable|असुरक्षित|અસુરક્ષિત',EN:'Endangered|संकटग्रस्त|જોખમગ્રસ્ત',
 CR:'Critically endangered|गंभीर संकटग्रस्त|અતિ જોખમગ્રસ્ત',EW:'Extinct in the wild|प्रकृति में विलुप्त|કુદરતમાં લુપ્ત',
 DD:'Data deficient|अपर्याप्त डेटा|અપૂરતો ડેટા',EX:'Extinct|विलुप्त|લુપ્ત',
 hi:'Hindi · हिन्दी|हिन्दी|હિન્દી',gu:'Gujarati · ગુજરાતી|गुजराती|ગુજરાતી'
}
const editions={Q115962546:'2022.2',Q110235407:'2021.3',Q136547248:'2025.2',Q80825288:'2019.3',Q141773963:'2026.1',Q124326270:'2023.1'}
const $=id=>document.getElementById(id)
const url=new URL(location.href)
const langs=['en','hi','gu']
let saved
try{saved=localStorage.getItem('vod-lang')}catch{}
let lang=url.searchParams.get('lang')||saved||navigator.language.split('-')[0]
if(!langs.includes(lang))lang='en'
const t=k=>words[k].split('|')[langs.indexOf(lang)]
function add(parent,tag,value='',href){
 const el=document.createElement(tag)
 el.textContent=value
 if(href)el.href=href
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
async function read(file){
 const r=await fetch(file)
 if(!r.ok)throw Error(file)
 return r.json()
}
function start([profiles,rescues,transfers,places,metadata]){
 const rows=profiles.map(p=>({...p,...metadata[p.series_id]}))
 const fields=['rescue_country','transfer_from','return_country','country_of_origin']
 const countries=places.filter(p=>fields.some(k=>[...rescues,...transfers].some(r=>r[k]===p.country)))
 let place=countries.find(p=>p.iso3===url.searchParams.get('country'))||countries.find(p=>p.iso3==='IND')
 let role=fields.find(k=>[...rescues,...transfers].some(r=>r[k]===place.country)),offset=0
 const display=p=>new Intl.DisplayNames([lang],{type:'region'}).of(region[p.iso3])
 const region={IND:'IN',ARE:'AE',ARM:'AM',AUT:'AT',BEL:'BE',BHR:'BH',DEU:'DE',FRA:'FR',GUY:'GY',IDN:'ID',JPN:'JP',LKA:'LK',MEX:'MX',SVK:'SK',TGO:'TG',THA:'TH',TUN:'TN',VEN:'VE',ZAF:'ZA'}
 function dashboard(){
  $('metrics').replaceChildren()
  $('evidence').replaceChildren()
  fields.forEach(field=>{
   const list=(field==='country_of_origin'?transfers:rescues).filter(r=>r[field]===place.country)
   const button=add($('metrics'),'button',t(field))
   add(button,'strong',list.length)
   button.setAttribute('aria-pressed',field===role)
   button.onclick=()=>{role=field;dashboard();$('metrics').children[fields.indexOf(field)].focus()}
   if(role!==field)return
   $('total').textContent=display(place)+' · '+t(field)+' · '+list.length
   for(const r of list){
    const a=add($('evidence'),'a',[r.record_id,r.species,r.event_date||r.report_period,r.subject].filter(Boolean).join(' · ')+' ↗',r.source_url)
    a.title=r.locator
   }
  })
  $('evidence').scrollTop=0
 }
 function directory(){
  const q=$('query').value.trim().normalize().toLowerCase()
  const f=$('filter').value
  const matches=rows.filter(r=>(f==='all'||r[f]||r.code===f)&&[r.common_name,r.inventory_name,r.hi,r.gu,r.series_id].some(n=>n&&n.normalize().toLowerCase().includes(q)))
  $('count').textContent=matches.length?(offset+1)+'–'+Math.min(offset+10,matches.length)+' / '+matches.length:'0'
  $('prev').disabled=offset===0
  $('next').disabled=offset+10>=matches.length
  $('cards').replaceChildren()
  for(const r of matches.slice(offset,offset+10)){
   const card=add($('cards'),'article')
   add(add(card,'h3'),'a',r.common_name,r.profile_url)
   add(card,'i',r.inventory_name)
   for(const k of ['hi','gu'])add(card,'p',t(k)+' · '+(r[k]||'—'))
   const status=add(card,'p',t('code')+' · ')
   if(r.code){
    add(status,'a',r.code+' '+t(r.code),'https://www.iucnredlist.org/species/'+r.iucn)
    add(status,'a',' · IUCN '+editions[r.edition],'https://www.wikidata.org/wiki/'+r.edition)
   }else status.append('—')
   if(r.rangeText)add(add(card,'p',r.rangeText[lang]+' '),'a','IUCN CatSG ↗',r.rangeSource)
   if(r.map)add(card,'a',t('map')+' ↗ ','https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(r.map))
   else add(card,'span',t('map')+' · — ')
   if(r.id)add(card,'a','Wikidata ↗','https://www.wikidata.org/wiki/'+r.id)
  }
 }
 function render(){
  translate()
  $('place').replaceChildren(...countries.map(p=>new Option(display(p),p.iso3)))
  $('place').value=place.iso3
  const f=$('filter').value||'all'
  $('filter').replaceChildren(...['all','hi','gu','map','rangeText','code',...new Set(rows.map(r=>r.code).filter(Boolean))].map(k=>new Option(t(k),k)))
  $('filter').value=f
  dashboard()
  directory()
  $('loading').hidden=true
  document.querySelector('article').hidden=false
 }
 $('query').value=url.searchParams.get('q')||''
 $('query').oninput=$('filter').onchange=()=>{offset=0;directory()}
 $('prev').onclick=()=>{offset-=10;directory();$('species').scrollIntoView()}
 $('next').onclick=()=>{offset+=10;directory();$('species').scrollIntoView()}
 $('place').onchange=()=>{
  place=countries.find(p=>p.iso3===$('place').value)
  role=fields.find(k=>[...rescues,...transfers].some(r=>r[k]===place.country))
  url.searchParams.set('country',place.iso3)
  history.replaceState(null,'',url)
  dashboard()
 }
 $('lang').onchange=()=>{lang=$('lang').value;url.searchParams.set('lang',lang);history.replaceState(null,'',url);render()}
 render()
 if(location.hash==='#species')$('species').scrollIntoView()
}
Promise.all([...['species_master','rescues','transfers','country_labels'].map(k=>read('/api/v2.8.0/'+k+'.json')),read('/knowledge.json')])
 .then(start).catch(e=>{$('loading').textContent=t('fail');console.error(e)})
