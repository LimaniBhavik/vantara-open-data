'use strict'
const strings={
 watch:'Watchlist · this browser|निगरानी सूची · इस ब्राउज़र में|દેખરેખ યાદી · આ બ્રાઉઝરમાં',
 blocked:'Storage unavailable|सहेज नहीं सके|સંગ્રહ ઉપલબ્ધ નથી',
 changes:'Latest source changes · pending review|स्रोत में बदलाव · समीक्षा बाकी|સ્રોત ફેરફાર · સમીક્ષા બાકી',
 ack:'Mark changes as read|पढ़ा हुआ चिह्नित करें|વાંચેલ તરીકે ચિહ્નિત કરો',
 unread:'Unread|अपठित|વાંચ્યા વગરનાં',
 test:'Forecast backtest|पूर्वानुमान की जाँच|આગાહીની ચકાસણી',
 how:'Two years ahead, worldwide records. Compare the linear trend with repeating the last training count. Lower mean absolute error is better.|दो वर्ष आगे के वैश्विक रिकॉर्ड। रैखिक रुझान और अंतिम संख्या की तुलना। कम औसत निरपेक्ष त्रुटि बेहतर है।|બે વર્ષ આગળની વૈશ્વિક નોંધો. રેખીય વલણ અને છેલ્લી સંખ્યાની સરખામણી. ઓછી સરેરાશ નિરપેક્ષ ભૂલ વધુ સારી.',
 mae:'Mean absolute error · trend / repeat|औसत निरपेक्ष त्रुटि · रुझान / दोहराव|સરેરાશ નિરપેક્ષ ભૂલ · વલણ / પુનરાવર્તન',
 columns:'Year · actual / trend / repeat|वर्ष · वास्तविक / रुझान / दोहराव|વર્ષ · વાસ્તવિક / વલણ / પુનરાવર્તન',
 timeline:'Conservation timeline|संरक्षण समयरेखा|સંરક્ષણ સમયરેખા',
 dates:'IUCN event years and provider retrieval dates. Differences between sources may reflect publication delays.|IUCN घटना वर्ष और डेटा प्राप्ति की तिथियाँ। प्रकाशन में देरी से अंतर संभव है।|IUCN ઘટના વર્ષ અને માહિતી મેળવ્યાની તારીખો. પ્રકાશનમાં વિલંબથી તફાવત શક્ય છે.',
 title:'Global Wildlife Monitoring|वैश्विक वन्यजीव निगरानी|વૈશ્વિક વન્યજીવ દેખરેખ',
 intro:'Play a decade of observation maps, compare reporting patterns and explore an illustrative forecast.|दस वर्षों के अवलोकन मानचित्र चलाएँ, रिपोर्टिंग की तुलना करें और अनुमान देखें।|દસ વર્ષના અવલોકન નકશા ચલાવો, નોંધોની સરખામણી કરો અને અંદાજ જુઓ.',
 workspace:'Workspace|कार्यस्थल|કાર્યસ્થળ',download:'Download data & methods|डेटा और विधियाँ डाउनलोड करें|ડેટા અને પદ્ધતિઓ ડાઉનલોડ કરો',
 templates:'Dashboard templates|डैशबोर्ड टेम्पलेट|ડૅશબોર્ડ નમૂના',cats:'Big cats|बड़ी बिल्लियाँ|મોટી બિલાડીઓ',india:'India focus|भारत|ભારત',desert:'Desert species|रेगिस्तानी जीव|રણની પ્રજાતિઓ',
 species:'Primary species|मुख्य प्रजाति|મુખ્ય પ્રજાતિ',compare:'Compare with|तुलना करें|સરખામણી કરો',none:'None|कोई नहीं|કોઈ નહીં',
 style:'Chart style|चार्ट शैली|આલેખ શૈલી',line:'Lines|रेखाएँ|રેખાઓ',bar:'Bars|स्तंभ|સ્તંભ',period:'Chart period|चार्ट अवधि|આલેખ સમયગાળો',
 share:'Copy dashboard link|डैशबोर्ड लिंक कॉपी करें|ડૅશબોર્ડ લિંક કૉપિ કરો',save:'Save template locally|टेम्पलेट सहेजें|નમૂનો સાચવો',restore:'Restore template|टेम्पलेट खोलें|નમૂનો ખોલો',
 done:'Saved|सहेजा गया|સાચવ્યું',copied:'Link copied|लिंक कॉपी हुआ|લિંક કૉપિ થઈ',manual:'Copy the link above|ऊपर का लिंक कॉपी करें|ઉપરની લિંક કૉપિ કરો',
 map:'Country playback · 2016–2025|देश मानचित्र · 2016–2025|દેશ નકશો · 2016–2025',
 scope:'Annual GBIF records for the primary species. The country selection affects the map only. Small territories may appear only in the table.|मुख्य प्रजाति के वार्षिक GBIF रिकॉर्ड। देश चयन केवल मानचित्र के लिए है। छोटे क्षेत्र केवल तालिका में हो सकते हैं।|મુખ્ય પ્રજાતિની વાર્ષિક GBIF નોંધો. દેશની પસંદગી માત્ર નકશા માટે છે. નાના પ્રદેશો ફક્ત કોષ્ટકમાં હોઈ શકે છે.',
 unmapped:'No country series. Choose a template for map playback.|देशवार डेटा उपलब्ध नहीं। मानचित्र के लिए टेम्पलेट चुनें।|દેશવાર ડેટા ઉપલબ્ધ નથી. નકશા માટે નમૂનો પસંદ કરો.',
 country:'Country or territory|देश या क्षेत्र|દેશ અથવા પ્રદેશ',all:'All mapped records|सभी देश रिकॉर्ड|બધી દેશ નોંધો',speed:'Playback speed|गति|ઝડપ',play:'Play|चलाएँ|ચલાવો',pause:'Pause|रोकें|રોકો',table:'View values|मान देखें|મૂલ્યો જુઓ',
 chart:'Worldwide observation records|विश्वव्यापी अवलोकन रिकॉर्ड|વૈશ્વિક અવલોકન નોંધો',export:'Export chart CSV|चार्ट CSV डाउनलोड करें|આલેખ CSV ડાઉનલોડ કરો',
 forecast:'2027 reporting forecast|2027 रिपोर्टिंग अनुमान|2027 નોંધોનો અંદાજ',
 method:'Linear extrapolation of worldwide 2016–2025 counts. The nominal 95% prediction interval assumes stable reporting and independent errors. Reporting changes and repeat sightings can distort it. This does not forecast population size.|2016–2025 के वैश्विक रिकॉर्ड का रैखिक अनुमान। 95% पूर्वानुमान अंतराल स्थिर रिपोर्टिंग और स्वतंत्र त्रुटियाँ मानता है। दोहराव और रिपोर्टिंग बदलाव असर डालते हैं। यह जनसंख्या का अनुमान नहीं है।|2016–2025ની વૈશ્વિક નોંધોનો રેખીય અંદાજ. 95% આગાહી અંતરાલ સ્થિર નોંધણી અને સ્વતંત્ર ભૂલો ધારે છે. પુનરાવર્તન અને નોંધણીમાં ફેરફારની અસર થાય છે. આ વસ્તીનો અંદાજ નથી.',
 sparse:'Fewer than five nonzero years. Forecast withheld.|पाँच से कम वर्षों में रिकॉर्ड। अनुमान उपलब्ध नहीं।|પાંચથી ઓછાં વર્ષમાં નોંધો. અંદાજ ઉપલબ્ધ નથી.',
 alerts:'Data quality alerts|डेटा गुणवत्ता चेतावनी|ડેટા ગુણવત્તા ચેતવણીઓ',monitor:'Source checks|स्रोत जाँच|સ્રોત તપાસ',
 gap:'Years without observations|बिना अवलोकन के वर्ष|અવલોકન વિનાનાં વર્ષ',ok:'Selected series passed coverage checks.|चयनित डेटा की जाँच सफल।|પસંદ કરેલા ડેટાની તપાસ સફળ.',
 mismatch:'Country totals differ from global series|देश और विश्व के कुल अलग हैं|દેશ અને વૈશ્વિક કુલ અલગ છે',
 fail:'Unavailable|अनुपलब्ध|અનુપલબ્ધ',review:'Checks requiring review|समीक्षा के लिए जाँच|સમીક્ષા માટે તપાસ',stale:'Monitor older than 48 hours|जाँच 48 घंटे से पुरानी|તપાસ 48 કલાકથી જૂની'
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
const templates={
 cats:['panthera-pardus','panthera-onca','line','2016',''],
 india:['naja-naja','pavo-cristatus','bar','2021','IN'],
 desert:['oryx-leucoryx','caracal-caracal','line','2019','']
}
const keys=['species','compare','style','period','country','year','speed']
const storage='vantara.observatory.38'
function svg(parent,tag,attrs,text=''){
 const node=document.createElementNS('http://www.w3.org/2000/svg',tag)
 for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v)
 node.textContent=text;parent.append(node);return node
}
async function read(path){
 const r=await fetch(path)
 if(!r.ok)throw Error(path)
 return r.json()
}
function start([master,atlas,annual,maps,borders,forecast,extra,data]){
 Object.assign(maps,extra)
 const names=new Map(master.map(r=>[r.series_id,r.common_name]))
 const ids=Object.keys(annual.rows).sort((a,b)=>names.get(a).localeCompare(names.get(b)))
 const ordered=[...Object.keys(maps),...ids.filter(id=>!maps[id])]
 let timer,region,feed
 function state(){return Object.fromEntries(keys.map(k=>[k,$(k).value]))}
 function options(key,list,label,value){
  $(key).replaceChildren(...list.map(k=>new Option(label(k),k)))
  if(list.includes(value))$(key).value=value
 }
 function stop(){
  clearInterval(timer);timer=null;$('play').textContent=t('play')
 }
 function apply(s){
  stop()
  document.documentElement.lang=lang
  document.title=t('title')+' · Vantara Open Data'
  $('lang').value=lang
  try{localStorage.setItem('vod-lang',lang)}catch{}
  region=new Intl.DisplayNames([lang],{type:'region'})
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i))
  $('templates').replaceChildren()
  for(const [k,v] of Object.entries(templates)){
   const btn=add($('templates'),'button',t(k))
   btn.onclick=()=>apply(Object.fromEntries(v.map((x,i)=>[keys[i],x])))
  }
  options('species',ordered,k=>(maps[k]?'● ':'')+names.get(k),s.species||templates.cats[0])
  options('compare',['',...ids.filter(k=>k!==$('species').value)],k=>names.get(k)||t('none'),s.compare??templates.cats[1])
  options('style',['line','bar'],t,s.style)
  options('period',['2016','2019','2021','2023'],k=>k+'–2025',s.period)
  options('speed',['1','2','0.5'],k=>k+'×',s.speed)
  $('year').value=s.year||'2016'
  const map=maps[$('species').value]
  $('playback').hidden=!map;$('unmapped').hidden=!!map
  const places=[...new Set(Object.values(map||{}).flatMap(Object.keys))].sort((a,b)=>region.of(a).localeCompare(region.of(b),lang))
  options('country',['',...places],k=>k?region.of(k):t('all'),s.country)
  $('link').hidden=true;$('notice').textContent=''
  update()
 }
 function frame(){
  const s=state(),counts=maps[s.species]?.[s.year]
  if(!counts)return
  const graph=$('map')
  graph.replaceChildren()
  graph.setAttribute('aria-label',names.get(s.species)+' · '+s.year)
  for(const [k,d] of Object.entries(borders)){
   const n=counts[k]
   const path=svg(graph,'path',{d,'fill-rule':'evenodd',class:'l'+(n?Math.min(5,Math.floor(Math.log10(n))+1):0)+(k===s.country?' selected':'')})
   if(n){
    path.dataset.code=k
    svg(path,'title',{},region.of(k)+' · '+fmt(n))
    path.onclick=()=>{$('country').value=k;stop();update()}
   }
  }
  $('legend').replaceChildren()
  ;['0','1–9','10–99','100–999','1,000–9,999','10,000+'].forEach((label,i)=>add($('legend'),'span',label).className='l'+i)
  $('stamp').textContent=s.year
  const total=s.country?counts[s.country]||0:Object.values(counts).reduce((a,b)=>a+b,0)
  $('selection').textContent=names.get(s.species)+' · '+$('country').selectedOptions[0].text+' · '+fmt(total)
  $('countries').replaceChildren()
  for(const [k,n] of Object.entries(counts).sort((a,b)=>b[1]-a[1]))add($('countries'),'p',region.of(k)+' · '+fmt(n))
 }
 function chart(){
  const s=state(),list=[s.species,s.compare].filter(Boolean)
  const years=Array.from({length:2026-Number(s.period)},(_,i)=>Number(s.period)+i)
  const max=Math.max(1,...list.flatMap(k=>annual.rows[k].slice(Number(s.period)-2016)))
  for(const k of ['labels','plot','values','estimates','warnings'])$(k).replaceChildren()
  const graph=svg($('plot'),'svg',{viewBox:'0 0 800 310',role:'img','aria-label':t('chart')})
  const width=700/years.length
  const x=i=>80+width*(i+.5),y=n=>260-220*n/max
  for(let i=0;i<=4;i++){
   const n=max*i/4
   svg(graph,'line',{x1:80,x2:790,y1:y(n),y2:y(n),stroke:'#d4e0da'})
   svg(graph,'text',{x:76,y:y(n)+5,'text-anchor':'end'},fmt(n))
  }
  const table=add($('values'),'table'),head=add(add(table,'thead'),'tr')
  add(head,'th','UTC')
  const body=add(table,'tbody')
  const lines=['series_id,year,worldwide_records']
  years.forEach((year,i)=>{
   svg(graph,'text',{x:x(i),y:290,'text-anchor':'middle'},year)
   const tr=add(body,'tr')
   add(tr,'th',year)
   list.forEach(key=>{
    const count=annual.rows[key][year-2016]
    add(tr,'td',fmt(count));lines.push([key,year,count].join(','))
   })
  })
  list.forEach((key,j)=>{
   const values=annual.rows[key],color=j?'#a4450a':'#00644f'
   add($('labels'),'b',names.get(key))
   add(head,'th',names.get(key))
   const points=years.map((year,i)=>[x(i),y(values[year-2016])])
   if(s.style==='line')svg(graph,'polyline',{points:points.join(' '),stroke:color,'stroke-width':4,fill:'none'})
   points.forEach(([cx,cy],i)=>{
    const mark=s.style==='line'?svg(graph,'circle',{cx,cy,r:6,fill:color}):svg(graph,'rect',{x:cx+(j-list.length/2)*width*.35,y:cy,width:width*.32,height:260-cy,fill:color})
    svg(mark,'title',{},names.get(key)+' · '+years[i]+' · '+fmt(values[years[i]-2016]))
   })
   const card=add($('estimates'),'article'),prediction=forecast[key]
   add(card,'a',names.get(key)+' ↗','/research?species='+key)
   if(prediction){
    add(card,'strong',fmt(prediction[0]))
    add(card,'p','95% · '+fmt(prediction[1])+' – '+fmt(prediction[2]))
   }else add(card,'p',t('sparse'))
   add(card,'a','GBIF ↗','https://www.gbif.org/species/'+atlas[key].key)
   const warn=msg=>add($('warnings'),'p',names.get(key)+' · '+msg)
   const gaps=values.flatMap((v,i)=>v?[]:[2016+i])
   if(gaps.length)warn(t('gap')+' · '+gaps.join(', '))
   if(!prediction)warn(t('sparse'))
   if(!maps[key])warn(t('unmapped'))
   else if(values.some((n,i)=>Object.values(maps[key][2016+i]).reduce((a,b)=>a+b,0)!==n))warn(t('mismatch'))
  })
  if(!$('warnings').children.length)add($('warnings'),'p',t('ok'))
  $('export').onclick=()=>{
   const href=URL.createObjectURL(new Blob([lines.join('\n')+'\n'],{type:'text/csv'}))
   const el=add(document.body,'a','',href)
   el.download='worldwide-observations.csv';el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(href),30000)
  }
 }
 const watchKey='vod.watch39',seenKey='vod.seen39'
 function stored(key){
  try{
   const data=JSON.parse(localStorage.getItem(key))
   if(Array.isArray(data))return new Set(data)
  }catch{}
  return new Set()
 }
 const watched=stored(watchKey)
 function persist(key,set){
  try{localStorage.setItem(key,JSON.stringify([...set]));$('local').textContent=''}
  catch{$('local').textContent=t('blocked')}
 }
 $('toggle').onclick=()=>{
  const k=state().species
  if(watched.has(k))watched.delete(k)
  else watched.add(k)
  persist(watchKey,watched);review()
 }
 function review(){
  const s=state()
  $('toggle').textContent=(watched.has(s.species)?'− ':'+ ')+names.get(s.species)
  $('watched').replaceChildren()
  for(const k of watched){
   if(!ids.includes(k))continue
   const button=add($('watched'),'button',names.get(k)+(maps[k]?' ●':''))
   button.onclick=()=>apply({...state(),species:k,country:'',compare:''})
  }
  $('scores').replaceChildren();$('history').replaceChildren()
  for(const k of [s.species,s.compare].filter(Boolean)){
   const panel=add($('scores'),'article'),timeline=add($('history'),'article')
   for(const card of [panel,timeline])add(card,'h3',names.get(k))
   const rows=data.tests[k]||[]
   if(rows.length){
    const avg=i=>fmt(Math.round(rows.reduce((a,r)=>a+r[i],0)/rows.length*10)/10)
    add(panel,'strong',t('mae')+' · '+avg(3)+' / '+avg(5))
    add(panel,'p',t('columns'))
    for(const [year,pred,actual,,base] of rows)add(panel,'div',year+' · '+[actual,pred,base].map(fmt).join(' / '))
   }else add(panel,'p',t('fail'))
   const events=data.history[k]||[]
   if(!events.length)add(timeline,'p',t('fail'))
   for(const [date,provider,prior,code,link] of events){
    const row=add(timeline,'p')
    add(row,'a',date+' · '+provider+' ↗',link)
    add(row,'strong','  '+(prior?prior+' → ':'')+code)
   }
  }
 }
 function changes(){
  const box=$('changes'),seen=stored(seenKey)
  box.replaceChildren()
  $('ack').disabled=true
  if(!feed){box.textContent=t('fail');return}
  const alerts=[]
  for(const [key,r] of Object.entries(feed.sources)){
   if(r.last_change)alerts.push([key+' '+r.last_change,key+' · '+r.last_change])
   if(r.state!=='ok')add(box,'p',key+' · '+r.state)
  }
  for(const r of feed.conservation||[]){
   if(r.state!=='matched')add(box,'p',(watched.has(r.id)?'★ ':'')+(names.get(r.id)||r.id)+' · '+r.state)
  }
  const unread=alerts.filter(([id])=>!seen.has(id))
  add(box,'b',t('unread')+' · '+unread.length)
  for(const [id,label] of alerts)add(box,'div',(seen.has(id)?'✓ ':'● ')+label)
  $('ack').disabled=!unread.length
  $('ack').onclick=()=>{persist(seenKey,new Set(alerts.map(([id])=>id)));changes()}
 }
 function monitor(){
  changes()
  const box=$('monitor')
  box.replaceChildren()
  if(!feed){box.textContent=t('monitor')+' · '+t('fail');return}
  const issues=[...Object.entries(feed.sources).filter(([,r])=>r.state!=='ok').map(([k])=>k),...(feed.conservation||[]).filter(r=>r.state!=='matched').map(r=>names.get(r.id)||r.id)]
  add(box,'b',t('review')+' · '+issues.length+' · '+feed.checked_at)
  if(Date.now()-Date.parse(feed.checked_at)>172800000)add(box,'p',t('stale'))
  for(const issue of issues)add(box,'p',issue)
 }
 function update(){
  $('link').hidden=true;$('notice').textContent=''
  frame();chart();review();monitor()
 }
 $('play').onclick=()=>{
  if(timer){stop();return}
  $('play').textContent=t('pause')
  $('link').hidden=true
  timer=setInterval(()=>{$('year').value=Number($('year').value)===2025?2016:Number($('year').value)+1;frame()},1400/Number($('speed').value))
 }
 for(const key of keys)$(key).oninput=()=>{
  stop()
  if(key==='species')apply(state())
  else update()
 }
 $('share').onclick=async()=>{
  stop()
  const link=new URL('/observatory',location.origin)
  link.search=new URLSearchParams({...state(),lang})
  $('link').hidden=false;$('link').value=link.href;$('link').select()
  try{await navigator.clipboard.writeText(link.href);$('notice').textContent=t('copied')}
  catch{$('notice').textContent=t('manual')}
 }
 $('save').onclick=()=>{
  try{localStorage.setItem(storage,JSON.stringify(state()));$('notice').textContent=t('done')}
  catch{$('notice').textContent=t('fail')}
 }
 $('restore').onclick=()=>{
  try{const v=JSON.parse(localStorage.getItem(storage));if(v)apply(v);else $('notice').textContent=t('fail')}
  catch{$('notice').textContent=t('fail')}
 }
 $('lang').onchange=()=>{lang=$('lang').value;apply(state())}
 apply(Object.fromEntries(url.searchParams))
 $('loading').hidden=true;document.querySelector('article').hidden=false
 read('https://raw.githubusercontent.com/LimaniBhavik/vantara-open-data/main/monitor/latest.json').then(data=>{feed=data;monitor()}).catch(()=>{feed=null;monitor()})
}
Promise.all(['/api/v2.8.0/species_master.json','/records33.json','/years34.json','/maps38.json','/borders33.json','/forecasts38.json','/maps39.json','/monitoring.json'].map(read)).then(start).catch(e=>{$('loading').textContent=t('fail');console.error(e)})
