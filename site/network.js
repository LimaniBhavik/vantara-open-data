'use strict'
const strings={
 workspace:'My workspace|मेरा कार्यक्षेत्र|મારું કાર્યસ્થળ',star:'Bookmark|बुकमार्क|બુકમાર્ક',pdf:'Print / Save PDF|प्रिंट / PDF सहेजें|પ્રિન્ટ / PDF સાચવો',
 help:'Drag a panel by ⠿ or use the arrows. Save the layout under Customize. Choose a bookmark to clear filters and open its network.|पैनल को ⠿ से खींचें या तीर का उपयोग करें। लेआउट सहेजें। बुकमार्क से फ़िल्टर हटाकर नेटवर्क खोलें।|પેનલને ⠿ વડે ખેંચો અથવા તીર વાપરો. ગોઠવણી સાચવો. બુકમાર્કથી ફિલ્ટર દૂર કરી નેટવર્ક ખોલો.',
 stats:'Statistical comparison|सांख्यिकीय तुलना|આંકડાકીય સરખામણી',compare:'Compare with|तुलना करें|સરખામણી કરો',
 limits:'Annual worldwide GBIF records. SD uses all selected years. Slope measures records per year, not population change. A dash means insufficient data.|विश्वव्यापी वार्षिक GBIF रिकॉर्ड। SD में सभी चुने वर्ष शामिल हैं। ढलान रिकॉर्ड का वार्षिक बदलाव है, आबादी का नहीं। डैश यानी अपर्याप्त डेटा।|વિશ્વભરની વાર્ષિક GBIF નોંધો. SDમાં બધા પસંદ કરેલા વર્ષ છે. ઢાળ નોંધોનો વાર્ષિક ફેરફાર છે, વસ્તીનો નહીં. ડૅશ એટલે અપૂરતો ડેટા.',
 years:'Years|वर्ष|વર્ષ',mean:'Mean|औसत|સરેરાશ',median:'Median|मध्यिका|મધ્યક',sd:'Population SD|मानक विचलन|પ્રમાણિત વિચલન',min:'Minimum|न्यूनतम|લઘુતમ',max:'Maximum|अधिकतम|મહત્તમ',slope:'Slope|ढलान|ઢાળ',
 range:'Visible panels and current result pages only|केवल दिखाई देने वाले पैनल और पृष्ठ|ફક્ત દેખાતી પેનલ અને પાનાં',up:'Move up|ऊपर|ઉપર',down:'Move down|नीचे|નીચે',
 fraction:'Shared / combined countries|साझा / कुल देश|સામાન્ય / કુલ દેશ',
 title:'Wildlife Research Workspace|वन्यजीव शोध कार्यक्षेत्र|વન્યજીવ સંશોધન કાર્યસ્થળ',
 intro:'Find related profiles, explore shared observation countries and build a dashboard for your research.|संबंधित प्रजातियाँ खोजें, अवलोकन के साझा देश देखें और अपना डैशबोर्ड बनाएँ।|સંબંધિત પ્રજાતિઓ શોધો, અવલોકનના સામાન્ય દેશો જુઓ અને તમારું ડૅશબોર્ડ બનાવો.',
 collections:'Research collections|शोध संग्रह|સંશોધન સંગ્રહ',dashboard:'Conservation|संरक्षण|સંરક્ષણ',
 graph:'Species network|प्रजाति नेटवर्क|પ્રજાતિ નેટવર્ક',list:'Matching profiles|मिलती प्रोफ़ाइल|મેળ ખાતી પ્રોફાઇલ',download:'Download data|डेटा डाउनलोड करें|ડેટા ડાઉનલોડ કરો',
 filters:'Explore the inventory|सूची खोजें|યાદી શોધો',search:'Search names|नाम खोजें|નામ શોધો',group:'Animal group|जीव समूह|પ્રાણી જૂથ',status:'Conservation status|संरक्षण स्थिति|સંરક્ષણ સ્થિતિ',
 country:'Observed in · all years|अवलोकन देश · सभी वर्ष|અવલોકન દેશ · બધાં વર્ષો',from:'From year|आरंभ वर्ष|શરૂઆતનું વર્ષ',to:'Through year|अंतिम वर्ष|છેલ્લું વર્ષ',minimum:'Minimum global records|न्यूनतम वैश्विक रिकॉर्ड|ઓછામાં ઓછી વૈશ્વિક નોંધો',
 relation:'Network links|नेटवर्क संबंध|નેટવર્ક જોડાણ',reset:'Reset filters|फ़िल्टर हटाएँ|ફિલ્ટર દૂર કરો',csv:'Export results · CSV|परिणाम डाउनलोड · CSV|પરિણામ ડાઉનલોડ · CSV',
 custom:'Customize and save on this browser|इस ब्राउज़र में डैशबोर्ड बनाएँ और सहेजें|આ બ્રાઉઝરમાં ડૅશબોર્ડ ગોઠવો અને સાચવો',
 name:'Dashboard name|डैशबोर्ड नाम|ડૅશબોર્ડનું નામ',boards:'Saved dashboards|सहेजे डैशबोर्ड|સાચવેલાં ડૅશબોર્ડ',
 shareBoard:'Share layout and filters including search|खोज सहित लेआउट और फ़िल्टर साझा करें|શોધ સહિત લેઆઉટ અને ફિલ્ટર શેર કરો',
 save:'Save|सहेजें|સાચવો',load:'Open|खोलें|ખોલો',delete:'Remove|हटाएँ|દૂર કરો',done:'Saved|सहेजा गया|સાચવ્યું',blocked:'Cannot save in this browser|ब्राउज़र में सहेज नहीं सकते|બ્રાઉઝરમાં સાચવી શકાતું નથી',
 method:'Green links join species in the same genus. Gold links require at least three shared countries and at least half the combined country list. These are data relationships, not evidence of interaction. Select a neighbor to re-center.|हरे संबंध समान वंश के हैं। सुनहरे संबंधों में कम से कम तीन साझा देश और संयुक्त सूची के कम से कम आधे देश साझा हैं। ये जीवों की पारस्परिक क्रिया का प्रमाण नहीं हैं। केंद्र बदलने के लिए प्रजाति चुनें।|લીલી કડીઓ એક જ વંશની છે. સોનેરી કડીઓમાં ઓછામાં ઓછા ત્રણ અને સંયુક્ત યાદીના ઓછામાં ઓછા અડધા દેશો સામાન્ય છે. આ જીવની પરસ્પર ક્રિયાનો પુરાવો નથી. કેન્દ્ર બદલવા પ્રજાતિ પસંદ કરો.',
 focus:'Focus species|केंद्र प्रजाति|કેન્દ્ર પ્રજાતિ',expand:'Clear filters around this species|इस प्रजाति के फ़िल्टर हटाएँ|આ પ્રજાતિ માટે ફિલ્ટર દૂર કરો',
 trend:'Worldwide observation records|वैश्विक अवलोकन रिकॉर्ड|વૈશ્વિક અવલોકન નોંધો',
 warning:'Country selects profiles. Counts include all countries for those profiles. Recording effort and repeat sightings affect totals. A dash means no verified series.|देश के अनुसार प्रोफ़ाइल चुनी जाती हैं। संख्या में उनके सभी देश शामिल हैं। रिपोर्टिंग और दोहराव से कुल प्रभावित होता है। डैश का अर्थ है श्रृंखला उपलब्ध नहीं है।|દેશ પ્રમાણે પ્રોફાઇલ પસંદ થાય છે. સંખ્યામાં તેમના બધા દેશો સામેલ છે. નોંધણી અને પુનરાવર્તનથી કુલ બદલાય છે. ડૅશ એટલે શ્રેણી ઉપલબ્ધ નથી.',
 mix:'Status breakdown|स्थिति वितरण|સ્થિતિનું વિતરણ',all:'All|सभी|બધા',missing:'No category|श्रेणी उपलब्ध नहीं|શ્રેણી ઉપલબ્ધ નથી',
 genus:'Same genus|समान वंश|સમાન વંશ',overlap:'Country overlap|साझा देश|સામાન્ય દેશ',both:'Both|दोनों|બંને',
 links:'Distinct links|अलग संबंध|અલગ જોડાણો',profiles:'Profiles|प्रोफ़ाइल|પ્રોફાઇલ',series:'Profiles with yearly data|वार्षिक डेटा वाली प्रोफ़ाइल|વાર્ષિક ડેટાવાળી પ્રોફાઇલ',records:'Records|रिकॉर्ड|નોંધો',
 none:'No matching links|कोई संबंध नहीं मिला|કોઈ કડી મળી નથી',empty:'No matching profiles|कोई प्रोफ़ाइल नहीं मिली|કોઈ પ્રોફાઇલ મળી નથી',
 prev:'Previous|पिछला|અગાઉનું',next:'Next|अगला|આગળ',fail:'Unable to load. Reload the page.|पृष्ठ फिर खोलें।|પાનું ફરી ખોલો.',
 LC:'Least Concern|कम चिंता|ઓછી ચિંતા',NT:'Near Threatened|संकट के निकट|જોખમની નજીક',VU:'Vulnerable|असुरक्षित|અસુરક્ષિત',EN:'Endangered|संकटग्रस्त|જોખમગ્રસ્ત',CR:'Critically Endangered|गंभीर संकटग्रस्त|અતિ જોખમગ્રસ્ત',EW:'Extinct in the Wild|प्रकृति में विलुप्त|કુદરતમાં લુપ્ત',DD:'Data Deficient|अपर्याप्त डेटा|અપૂરતો ડેટા',NE:'Not Evaluated|आकलन नहीं हुआ|મૂલ્યાંકન થયું નથી',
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
function draw(parent,tag,attrs,text=''){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag)
 Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v))
 el.textContent=text
 parent.append(el)
 return el
}
const years=Array.from({length:10},(_,i)=>String(2016+i))
const filters=['query','group','category','country','from','to','minimum','relation']
const panels=['network','stats','trend','mix','results']
const storage='vantara.dashboards.36'
function start([master,atlas,prior,aliases,annual,edges]){
 const rows=master.map(p=>{
  const id=p.series_id, info=atlas[id], old=prior[id]
  const labels=[p.common_name,p.inventory_name,id,old?.gu,old?.hi,...(info?.names||[]).map(x=>x[1]),...Object.values(aliases[id]||{}).flat()]
  return {id,p,info,category:info?.direct?.code||info?.code||'missing',search:labels.filter(Boolean).join(' ').normalize().toLowerCase(),values:annual.rows[id]}
 })
 const byId=new Map(rows.map(r=>[r.id,r]))
 const groups=[...new Set(master.map(p=>p.report_group))].sort()
 const codes=[...new Set(rows.map(r=>r.category))].sort()
 const countries=[...new Set(rows.flatMap(r=>Object.keys(r.info?.counts||{})))]
 let focus=url.searchParams.get('species')||'panthera-pardus',selected=[],links=[],neighbors=[],page=0,offset=0,boards=[]
 try{const b=JSON.parse(localStorage.getItem(storage));if(Array.isArray(b))boards=b.filter(x=>x&&typeof x.name==='string'&&x.filters&&Array.isArray(x.panels))}catch{}
 const markKey='vantara.bookmarks.37'
 let marks=[],zoom=1,second='',drag=''
 try{marks=[...new Set(JSON.parse(localStorage.getItem(markKey)||'[]'))].filter(k=>byId.has(k))}catch{}
 function bookmarks(){
  $('marks').replaceChildren()
  $('star').disabled=!focus
  $('star').setAttribute('aria-pressed',marks.includes(focus))
  $('star').textContent=(marks.includes(focus)?'★ ':'☆ ')+t('star')+(focus?' · '+byId.get(focus).p.common_name:'')
  for(const key of marks){
   const btn=add($('marks'),'button',byId.get(key).p.common_name)
   btn.onclick=()=>{apply({focus:key});$('network').scrollIntoView()}
  }
 }
 $('star').onclick=()=>{
  marks=marks.includes(focus)?marks.filter(k=>k!==focus):[...marks,focus]
  try{localStorage.setItem(markKey,JSON.stringify(marks))}catch{$('message').textContent=t('blocked')}
  bookmarks()
 }
 function layout(order){
  const clean=[...new Set([...order.filter(k=>panels.includes(k)),...panels])]
  panels.splice(0,panels.length,...clean)
  for(const key of panels){
   $('results').parentNode.append($(key))
   $('panels').append($('show-'+key).parentNode)
  }
 }
 function move(key,index){
  const order=panels.filter(k=>k!==key)
  order.splice(index,0,key)
  layout(order)
  $(key).scrollIntoView({block:'nearest'})
 }
 for(const key of panels){
  const el=$(key),bar=document.createElement('div')
  el.prepend(bar);bar.className='tools handles'
  const handle=add(bar,'span','⠿')
  handle.draggable=true
  handle.ondragstart=e=>{drag=key;e.dataTransfer.setData('text/plain',key)}
  handle.ondragend=()=>{drag='';document.querySelectorAll('.drop').forEach(n=>n.classList.remove('drop'))}
  el.ondragover=e=>{if(drag){e.preventDefault();el.classList.add('drop')}}
  el.ondragleave=()=>el.classList.remove('drop')
  el.ondrop=e=>{if(drag){e.preventDefault();move(drag,panels.indexOf(key));el.classList.remove('drop');drag=''}}
  for(const direction of [-1,1]){
   const btn=add(bar,'button',direction<0?'↑':'↓')
   btn.dataset.direction=direction
   btn.onclick=()=>{
    const visible=panels.filter(k=>!$(k).hidden)
    const target=visible[visible.indexOf(key)+direction]
    if(target){move(key,panels.indexOf(target));btn.focus({preventScroll:true})}
   }
  }
 }
 function magnify(n){
  zoom=Math.max(1,Math.min(4,n))
  $('drawing').dataset.zoom=zoom
  $('zoom').textContent=zoom*100+'%'
  $('minus').disabled=zoom===1
  $('plus').disabled=zoom===4
  const box=$('drawing')
  box.scrollLeft=(box.scrollWidth-box.clientWidth)/2
  box.scrollTop=(box.scrollHeight-box.clientHeight)/2
 }
 $('plus').onclick=()=>magnify(zoom+.5)
 $('minus').onclick=()=>magnify(zoom-.5)
 $('zoom').onclick=()=>magnify(1)
 function statistics(){
  const box=$('statistics')
  box.replaceChildren()
  const choices=selected.filter(r=>r.values)
  if(!choices.some(r=>r.id===second)||second===focus)second=choices.find(r=>r.id!==focus)?.id||''
  for(const k of ['left','right']){
   const opts=k==='left'?selected:choices.filter(r=>r.id!==focus)
   $(k).replaceChildren(...opts.map(r=>new Option(r.p.common_name+' · '+r.p.inventory_name,r.id)))
   $(k).value=k==='left'?focus:second
  }
  if(!focus){box.textContent=t('empty');return}
  const from=Number($('from').value),to=Number($('to').value)
  const pair=[byId.get(focus),byId.get(second)]
  const series=pair.map(r=>{
   if(!r?.values)return []
   const data=r.values.slice(from-2016,to-2015)
   const n=data.length,mid=(n-1)/2,sorted=[...data].sort((a,b)=>a-b)
   const sum=data.reduce((s,x)=>s+x,0),avg=sum/n
   return [n,sum,avg,(sorted[Math.floor(mid)]+sorted[Math.ceil(mid)])/2,
    Math.sqrt(data.reduce((s,x)=>s+(x-avg)**2,0)/n),Math.min(...data),Math.max(...data),
    n>1?data.reduce((s,x,i)=>s+(i-mid)*x,0)/(n*(n*n-1)/12):null]
  })
  const table=add(box,'table')
  const head=add(add(table,'thead'),'tr')
  add(head,'th',from+'–'+to)
  pair.forEach(r=>add(head,'th',r?.p.common_name||'—'))
  const body=add(table,'tbody')
  ;['years','records','mean','median','sd','min','max','slope'].forEach((key,i)=>{
   const tr=add(body,'tr')
   add(tr,'th',t(key)).scope='row'
   for(const s of series)add(tr,'td',s[i]==null?'—':s[i].toLocaleString(lang+'-IN',{maximumFractionDigits:2}))
  })
 }
 $('left').onchange=()=>center($('left').value)
 $('right').onchange=()=>{second=$('right').value;statistics()}
 $('pdf').onclick=()=>{
  const summary=filters.map(k=>$(k).selectedOptions?.[0]?.text||$(k).value).filter(Boolean)
  $('report').textContent=summary.join(' · ')+' · '+t('range')+' · '+location.origin+'/discovery'
  window.print()
 }
 function options(key,choices,label){
  const current=$(key).value
  $(key).replaceChildren(...choices.map(c=>new Option(label(c),c)))
  if(choices.includes(current))$(key).value=current
 }
 function boardList(){
  const current=$('boards').value
  options('boards',boards.map(b=>b.name),s=>s)
  if(boards.some(b=>b.name===current))$('boards').value=current
  $('load').disabled=$('delete').disabled=!boards.length
 }
 function persist(){
  try{localStorage.setItem(storage,JSON.stringify(boards));return true}
  catch{$('notice').textContent=t('blocked');return false}
 }
 function state(){
  return {order:[...panels],second,zoom,filters:Object.fromEntries(filters.map(k=>[k,$(k).value])),focus,panels:panels.filter(k=>!$(k).hidden)}
 }
 function apply(s){
  if(Array.isArray(s.order))layout(s.order)
  second=s.second||''
  zoom=Number.isFinite(s.zoom)?s.zoom:1
  const defaults={from:'2016',to:'2025',minimum:'0'}
  for(const k of filters){
   $(k).value=s.filters?.[k]??defaults[k]??''
   if($(k).tagName==='SELECT'&&$(k).selectedIndex<0)$(k).selectedIndex=0
  }
  focus=s.focus||'panthera-pardus'
  for(const key of panels){
   $(key).hidden=s.panels?!s.panels.includes(key):false
   $('show-'+key).checked=!$(key).hidden
  }
  update()
 }
 $('save').onclick=()=>{
  const name=$('name').value.trim()
  if(!name){$('name').focus();return}
  const board={name,...state()}
  const index=boards.findIndex(b=>b.name===name)
  if(index<0)boards.push(board)
  else boards[index]=board
  if(persist())$('notice').textContent=t('done')+' · '+name
  boardList();$('boards').value=name
 }
 $('load').onclick=()=>{
  const board=boards.find(b=>b.name===$('boards').value)
  if(board){$('name').value=board.name;apply(board)}
 }
 $('delete').onclick=()=>{
  boards=boards.filter(b=>b.name!==$('boards').value)
  $('notice').textContent=''
  persist();boardList()
 }
 function center(id){
  focus=id;offset=0;$('focus').value=id
  url.searchParams.set('species',id)
  history.replaceState(null,'',url)
  renderGraph()
 }
 function renderGraph(){
  bookmarks();statistics()
  const box=$('drawing')
  box.replaceChildren()
  requestAnimationFrame(()=>magnify(zoom));$('links').replaceChildren()
  neighbors=links.filter(e=>e[0]===focus||e[1]===focus).map(e=>({
   target:byId.get(e[0]===focus?e[1]:e[0]),type:e[2]&&e[3]?'both':e[2]?'genus':'overlap',shared:e[4],total:e[5]
  })).sort((a,b)=>(b.shared/(b.total||1))-(a.shared/(a.total||1))||a.target.id.localeCompare(b.target.id))
  const portion=neighbors.slice(offset,offset+8)
  $('back').disabled=!offset
  $('more').disabled=offset+8>=neighbors.length
  $('clear').disabled=!focus
  $('edgeCount').textContent=portion.length?(offset+1)+'–'+(offset+portion.length)+' / '+neighbors.length+' · '+t('links'):t(focus?'none':'empty')
  if(!portion.length)return
  const svg=draw(box,'svg',{viewBox:'0 0 760 400','aria-hidden':'true'})
  const node=(r,x,y,color,interactive)=>{
   const g=draw(svg,'g',{transform:'translate('+x+' '+y+')'})
   draw(g,'rect',{x:-105,y:-34,width:210,height:68,rx:18,fill:interactive?'#153f3c':'#dcf5b2',stroke:color,'stroke-width':2})
   const trim=s=>s.length>25?s.slice(0,23)+'…':s
   draw(g,'text',{'text-anchor':'middle',y:-3,fill:interactive?'white':'#133a31'},trim(r.p.common_name))
   draw(g,'text',{'text-anchor':'middle',y:17,fill:interactive?'#c5ddd5':'#275749','font-size':12},trim(r.p.inventory_name))
   draw(g,'title',{},r.p.common_name+' · '+r.p.inventory_name)
   if(interactive){g.setAttribute('role','button');g.onclick=()=>center(r.id)}
  }
  const positions=portion.map((n,i)=>{
   const x=i%2?640:120
   const count=Math.ceil((portion.length-i%2)/2)
   const y=200+(Math.floor(i/2)-(count-1)/2)*96
   const color=n.type==='overlap'?'#ffc371':'#83e1ac'
   draw(svg,'line',{x1:380,y1:200,x2:x,y2:y,stroke:color,'stroke-width':3})
   if(n.type==='both')draw(svg,'line',{x1:380,y1:200,x2:x,y2:y,stroke:'#ffc371','stroke-width':3,'stroke-dasharray':'9 9'})
   return [x,y,color]
  })
  node(byId.get(focus),380,200,'#fff',false)
  portion.forEach((n,i)=>{
   node(n.target,...positions[i],true)
   const entry=add($('links'),'article')
   const info=add(entry,'div')
   add(info,'b',n.target.p.common_name)
   add(info,'i',n.target.p.inventory_name)
   add(info,'span',t(n.type)+' · '+t('fraction')+' · '+(n.total?n.shared+' / '+n.total:'—'))
   const compare=new URLSearchParams({s0:focus,s1:n.target.id})
   add(entry,'a',t('relation')+' ↗','/conservation?'+compare)
   add(entry,'button',t('focus')).onclick=()=>{center(n.target.id);$('network').scrollIntoView()}
  })
  $('links').scrollTop=0
 }
 function cards(){
  const box=$('cards')
  box.replaceChildren()
  $('range').textContent=selected.length?(page+1)+'–'+Math.min(page+10,selected.length)+' / '+selected.length:t('empty')
  for(const r of selected.slice(page,page+10)){
   const item=add(box,'article'),name=add(item,'div')
   add(name,'a',r.p.common_name,'/species/'+r.id)
   add(name,'i',r.p.inventory_name)
   add(name,'span',t(r.category)+' · '+(r.values?fmt(r.sum):'—'))
   add(item,'a',t('trend')+' ↗','/research?species='+r.id)
   add(item,'button',t('focus')).onclick=()=>{
    $('network').hidden=false;$('show-network').checked=true
    center(r.id);$('network').scrollIntoView()
   }
  }
  box.scrollTop=0
  $('prev').disabled=!page
  $('next').disabled=page+10>=selected.length
 }
 function bars(key,values){
  const box=$(key)
  box.replaceChildren()
  const max=Math.max(1,...values.map(x=>x[1]))
  for(const [label,n] of values){
   const row=add(box,'div')
   add(row,'span',label)
   const p=add(row,'progress')
   p.max=max;p.value=n;p.setAttribute('aria-label',label)
   add(row,'b',fmt(n))
  }
 }
 function update(){
  const f=state().filters
  const range=years.filter(y=>y>=f.from&&y<=f.to)
  const q=f.query.trim().normalize().toLowerCase()
  selected=rows.filter(r=>{
   if(!r.search.includes(q)||(f.group&&r.p.report_group!==f.group)||(f.category&&r.category!==f.category)||(f.country&&!r.info?.counts[f.country]))return false
   r.sum=range.reduce((n,y)=>n+(r.values?.[Number(y)-2016]||0),0)
   return r.sum>=Math.max(0,Number(f.minimum))
  })
  const ids=new Set(selected.map(r=>r.id))
  links=edges.filter(([a,b,g,c])=>ids.has(a)&&ids.has(b)&&(!f.relation||(f.relation==='genus'?g:f.relation==='overlap'?c:g&&c)))
  const degree=new Map()
  for(const [a,b] of links)for(const id of [a,b])degree.set(id,(degree.get(id)||0)+1)
  if(!ids.has(focus))focus=links[0]?.[0]||selected[0]?.id||''
  $('focus').replaceChildren(...selected.map(r=>new Option(r.p.common_name+' · '+r.p.inventory_name+' ('+(degree.get(r.id)||0)+')',r.id)))
  $('focus').value=focus
  const matched=selected.filter(r=>r.values)
  $('summary').replaceChildren()
  for(const [label,value] of [['profiles',selected.length],['links',links.length],['series',matched.length],['records',matched.length?matched.reduce((n,r)=>n+r.sum,0):null]]){
   const card=add($('summary'),'article',t(label))
   add(card,'strong',value===null?'—':fmt(value))
  }
  page=offset=0
  renderGraph();cards()
  bars('series',matched.length?range.map(y=>[y,matched.reduce((n,r)=>n+r.values[Number(y)-2016],0)]):[])
  if(!matched.length)$('series').textContent='—'
  bars('breakdown',codes.map(k=>[t(k),selected.filter(r=>r.category===k).length]).filter(x=>x[1]))
  $('csv').disabled=!selected.length
  $('csv').onclick=()=>{
   const lines=['series_id,category,from_year,to_year,worldwide_records,filtered_degree,country_filter,edge_filter']
   for(const r of selected)lines.push([r.id,r.category,f.from,f.to,r.values?r.sum:'',degree.get(r.id)||0,f.country,f.relation].join(','))
   const href=URL.createObjectURL(new Blob([lines.join('\n')+'\n'],{type:'text/csv'}))
   const el=add(document.body,'a','',href)
   el.download='vantara-discovery.csv';el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(href),30000)
  }
 }
 function render(){
  document.documentElement.lang=lang;document.title=t('title')+' · Vantara Open Data'
  try{localStorage.setItem('vod-lang',lang)}catch{}
  $('lang').value=lang
  document.querySelectorAll('[data-direction]').forEach(btn=>btn.setAttribute('aria-label',t(btn.dataset.direction==='-1'?'up':'down')))
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i))
  const region=new Intl.DisplayNames([lang],{type:'region'})
  options('country',['',...countries.sort((a,b)=>region.of(a).localeCompare(region.of(b),lang))],k=>k?region.of(k):t('all'))
  options('group',['',...groups],k=>k||t('all'))
  options('category',['',...codes],k=>k?(k==='missing'?'':k+' · ')+t(k):t('all'))
  options('relation',['','genus','overlap','both'],k=>t(k||'all'))
  $('panels').replaceChildren()
  for(const k of panels){
   const label=add($('panels'),'label'),check=add(label,'input')
   label.draggable=true
   label.ondragstart=e=>{drag=k;e.dataTransfer.setData('text/plain',k)}
   label.ondragend=()=>{drag=''}
   label.ondragover=e=>{if(drag)e.preventDefault()}
   label.ondrop=e=>{
    if(!drag)return
    e.preventDefault()
    const order=panels.filter(key=>key!==drag)
    order.splice(panels.indexOf(k),0,drag)
    layout(order)
    drag=''
   }
   check.type='checkbox';check.id='show-'+k;check.checked=!$(k).hidden
   label.append(' ⠿ '+t(k==='network'?'graph':k==='results'?'list':k))
   check.onchange=()=>{$(k).hidden=!check.checked}
  }
  boardList();update()
  $('loading').hidden=true;document.querySelector('article').hidden=false
 }
 for(const k of ['from','to'])options(k,years,y=>y)
 $('to').value='2025';$('minimum').value='0'
 for(const key of filters)$(key).oninput=()=>{
  if($('from').value>$('to').value)$(key==='from'?'to':'from').value=$(key).value
  update()
 }
 $('focus').onchange=()=>center($('focus').value)
 $('back').onclick=()=>{offset-=8;renderGraph()}
 $('more').onclick=()=>{offset+=8;renderGraph()}
 $('prev').onclick=()=>{page-=10;cards()}
 $('next').onclick=()=>{page+=10;cards()}
 $('reset').onclick=()=>apply({})
 $('clear').onclick=()=>apply({focus})
 $('lang').onchange=()=>{lang=$('lang').value;url.searchParams.set('lang',lang);history.replaceState(null,'',url);render()}
 render()
 $('shareBoard').onclick=()=>{
  const link=new URL('/discovery',location.origin)
  link.searchParams.set('lang',lang)
  link.hash='board='+encodeURIComponent(JSON.stringify(state()))
  const field=$('boardLink')
  field.hidden=false;field.value=link.href;field.select()
  navigator.clipboard?.writeText(link.href).catch(()=>{})
 }
 function openBoard(){
  if(!location.hash.startsWith('#board='))return
  try{
   const s=JSON.parse(decodeURIComponent(location.hash.slice(7)))
   if(!byId.has(s.focus)||(s.second&&!byId.has(s.second))||![1,1.5,2,2.5,3,3.5,4].includes(s.zoom))return
   for(const list of [s.order,s.panels]){
    if(!Array.isArray(list)||list.length>panels.length||!list.every(k=>panels.includes(k)))return
   }
   for(const k of filters){
    const value=s.filters[k]
    if(typeof value!=='string'||($(k).options&&![...$(k).options].some(o=>o.value===value)))return
   }
   if(!/^\d*$/.test(s.filters.minimum)||s.filters.from>s.filters.to)return
   apply(s)
  }catch{$('notice').textContent=t('fail')}
 }
 window.addEventListener('hashchange',openBoard)
 openBoard()
}
async function read(path){
 const response=await fetch(path)
 if(!response.ok)throw Error(path)
 return response.json()
}
Promise.all(['/api/v2.8.0/species_master.json','/records33.json','/knowledge.json','/aliases34.json','/years34.json','/network.json'].map(read)).then(start).catch(e=>{$('loading').textContent=t('fail');console.error(e)})
