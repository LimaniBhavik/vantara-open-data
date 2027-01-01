;(()=>{
 const $=id=>document.getElementById(id)
 const url=new URL(location.href)
 let locale=url.searchParams.get('lang')
 try{locale=locale||localStorage.getItem('vod-lang')}catch{}
 $('lang').value=['hi','gu'].includes(locale)?locale:'en'
 document.documentElement.lang=$('lang').value
 const words={
 shared_name:'Multiple inventory labels share a reference name.|कई नामों का एक संदर्भ नाम है।|એક સંદર્ભ નામ માટે અનેક નોંધો છે.',
 date_conflict:'The printed dates conflict.|मुद्रित तारीखों में अंतर है।|છાપેલી તારીખો વિરોધાભાસી છે.',
 reused_serial:'This serial number occurs under different labels.|क्रमांक अलग नामों के लिए दोहराया गया।|ક્રમ અલગ નામો માટે ફરી વપરાયો છે.',
 secondary_components:'The facility components do not add up to its total.|केंद्र की संख्याओं का जोड़ कुल से अलग है।|કેન્દ્રની સંખ્યાઓનો સરવાળો કુલથી અલગ છે.',
 sex_breakdown:'The total balances but the movements by sex do not.|कुल सही है पर लिंग के अनुसार हिसाब नहीं मिलता।|કુલ મળે છે પણ લિંગ મુજબ હિસાબ મળતો નથી.',
 possible_overlap:'The same animals may be represented twice.|जानवरों की दोहरी गिनती संभव है।|પ્રાણીઓની બે વખત ગણતરી થઈ હોઈ શકે છે.',
 duplicate_withheld:'Possible duplicate row 468 excluded.|संभावित दोहराव के कारण पंक्ति 468 हटाई गई।|સંભવિત પુનરાવર્તનને કારણે પંક્તિ 468 બાકાત છે.',
 different_total:'The reports give different totals.|रिपोर्टों के कुल अलग हैं।|અહેવાલોમાં કુલ અલગ છે.',
 title:'Evidence and Corrections|प्रमाण और सुधार|પુરાવા અને સુધારા',
 desk:'My dashboard|मेरा डैशबोर्ड|મારું ડેશબોર્ડ',quality:'Data quality|डेटा गुणवत्ता|ડેટા ગુણવત્તા',
 intro:'Check inventory counts against the original pages. The 2025–26 filing remains unverified.|मूल पृष्ठ पर संख्या जाँचें। 2025–26 की रिपोर्ट सत्यापित नहीं हुई है।|મૂળ પાનાં પર સંખ્યા તપાસો. 2025–26નો અહેવાલ ચકાસાયો નથી.',
 zip:'Download data and methods|डेटा और विधियाँ डाउनलोड करें|ડેટા અને પદ્ધતિઓ ડાઉનલોડ કરો',
 find:'Review a record|रिकॉर्ड जाँचें|નોંધ તપાસો',filter:'Show series with|श्रेणी|શ્રેણી',
 search:'Name or record ID|नाम या रिकॉर्ड आईडी|નામ અથવા નોંધ આઈડી',
 gap:'Coverage counts years with a row. A dash means no included record. Zero is a reported count.|कवरेज में दर्ज वर्ष गिने गए हैं। डैश अनुपलब्ध रिकॉर्ड है। शून्य दर्ज संख्या है।|નોંધ ધરાવતા વર્ષો ગણ્યા છે. ડૅશ એટલે નોંધ ઉપલબ્ધ નથી. શૂન્ય નોંધાયેલી સંખ્યા છે.',
 correct:'Suggest a correction|सुधार सुझाएँ|સુધારો સૂચવો',
 privacy:'The draft stays here until you open GitHub. Review and submit there to publish. Omit personal details and sensitive animal locations.|GitHub खोलने तक मसौदा यहीं रहता है। वहाँ जाँचकर सार्वजनिक करें। निजी जानकारी और संवेदनशील स्थान न लिखें।|GitHub ખોલો ત્યાં સુધી ડ્રાફ્ટ અહીં રહે છે. ત્યાં તપાસીને જાહેર કરો. ખાનગી વિગતો અને સંવેદનશીલ સ્થાન ન લખો.',
 proposal:'Proposed change|प्रस्तावित सुधार|સૂચિત સુધારો',reason:'Evidence and page reference|प्रमाण और पृष्ठ|પુરાવા અને પાનું',
 prepare:'Preview draft|मसौदा देखें|ડ્રાફ્ટ જુઓ',review:'Review on GitHub ↗|GitHub पर जाँचें ↗|GitHub પર તપાસો ↗',
 method:'Methods and exclusions|विधियाँ और अपवर्जन|પદ્ધતિઓ અને બાકાત નોંધો',
 all:'All species|सभी प्रजातियाँ|બધી પ્રજાતિઓ',different:'Different closing totals|भिन्न अंतिम संख्याएँ|અલગ અંતિમ સંખ્યા',
 equal:'Equal closing totals|समान अंतिम संख्या|સમાન અંતિમ સંખ્યા',unpaired:'No second row linked|दूसरी पंक्ति नहीं जुड़ी|બીજી નોંધ જોડાઈ નથી',
 flags:'Review flags|समीक्षा के संकेत|તપાસનાં સૂચનો',missing:'Missing years|अनुपलब्ध वर्ष|ખૂટતાં વર્ષો',
 years:'Years covered|दर्ज वर्ष|નોંધાયેલાં વર્ષો',rows:'Rows with source locators|स्रोत सहित पंक्तियाँ|સ્રોત સાથે નોંધો',
 species:'Species profiles|प्रजाति परिचय|પ્રજાતિ પરિચય',closing:'Closing count|अंतिम संख्या|અંતિમ સંખ્યા',
 parts:'Male + female + unsexed|नर + मादा + अज्ञात|નર + માદા + અજ્ઞાત',
 moves:'Opening + births + acquisitions − disposals − deaths|आरंभ + जन्म + प्राप्ति − निपटान − मृत्यु|શરૂઆત + જન્મ + પ્રાપ્તિ − નિકાલ − મૃત્યુ',
 scope:'Compare labels and scope before drawing conclusions.|नाम और दायरा जाँचें।|નામ અને વ્યાપ તપાસો.',
 fail:'Data unavailable|डेटा अनुपलब्ध|ડેટા ઉપલબ્ધ નથી'
 }
 const t=k=>words[k].split('|')[['en','hi','gu'].indexOf($('lang').value)]
 document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t(n.dataset.t))
 $('lang').onchange=()=>{url.searchParams.set('lang',$('lang').value);location.assign(url)}
 const add=(parent,tag,text,href)=>{
  const el=document.createElement(tag);el.textContent=text
  if(href)el.href=href
  parent.append(el);return el
 }
 function start([[profiles,reports],[master]]){
  const ids=Object.keys(profiles).sort((a,b)=>master[a][0].localeCompare(master[b][0]))
  const years=['2020-21','2021-22','2022-23','2023-24','2024-25']
  const status=r=>!r[8].length?'unpaired':r[8][0]===total(r)?'equal':'different'
  const total=r=>r[6].reduce((a,b)=>a+b,0)
  const all=Object.values(profiles).flat()
  $('metrics').textContent=t('rows')+' · '+all.length+'　 /　'+t('different')+' · '+all.filter(r=>status(r)==='different').length
  const pick=$('species'),filter=$('filter')
  for(const k of ['all','different','flags','missing','equal','unpaired'])filter.add(new Option(t(k),k))
  const matches=r=>filter.value==='flags'?r[9].length:status(r)===filter.value
  let selected
  function reset(){
   $('preview').hidden=true;$('issue').removeAttribute('href')
  }
  function render(r){
   selected=r;reset();$('draft').reset()
   url.searchParams.set('species',pick.value);url.searchParams.set('year',r[1])
   history.replaceState(null,'',url)
   for(const b of $('years').children)b.setAttribute('aria-pressed',String(b.value===r[1]))
   const [rid,year,sid,page,type,locator,parts,moves,other,flags,note]=r
   const box=$('row');box.replaceChildren()
   const primary=add(box,'article',rid)
   add(primary,'strong',t('closing')+' · '+total(r))
   add(primary,'p',t('parts')+' · '+parts.join(' + ')+' = '+total(r))
   if(moves.length)add(primary,'p',t('moves')+' · '+moves.slice(0,3).join(' + ')+' − '+moves.slice(3,5).join(' − ')+' = '+total(r))
   add(primary,'a',sid+' · '+type+' p. '+page+' · '+locator+' ↗',reports[sid].source_url+(type==='PDF'||sid==='CZA2025'?'#page='+(Number(page)+(sid==='CZA2025'?1:0)):''))
   if(reports[sid].archive_url)add(primary,'a',' · Archive ↗',reports[sid].archive_url)
   const pair=add(box,'article',t(status(r)))
   if(flags.length)pair.className='warning'
   if(other.length){
    add(pair,'strong',other[3]+' · '+other[0])
    add(pair,'a','AR2025 · PDF p. '+other[1]+' · '+other[2]+' ↗',reports.AR2025.source_url+'#page='+other[1])
    add(pair,'p',t('scope'))
   }
   for(const flag of flags)add(pair,'p',t(flag))
   if(note)add(pair,'p',note)
  }
  function choose(){
   const k=pick.value,rows=profiles[k]
   $('profile').href='/species/'+k;$('profile').textContent=master[k][0]+' · '+master[k][1]+' ↗'
   $('coverage').textContent=t('years')+' · '+rows.length+' / 5'
   $('years').replaceChildren()
   for(const y of years){
    const r=rows.find(x=>x[1]===y)
    const b=add($('years'),'button',y+' · '+(r?total(r):'—'))
    b.value=y;b.disabled=!r;b.onclick=()=>render(r)
   }
   render(rows.filter(matches).at(-1)||rows.find(r=>r[1]===url.searchParams.get('year'))||rows.at(-1))
  }
  function list(){
   const q=$('query').value.trim().toLowerCase()
   const found=ids.filter(k=>(filter.value==='all'||(filter.value==='missing'?profiles[k].length<5:profiles[k].some(matches)))&&[k,...master[k].slice(0,2),...profiles[k].map(r=>r[0])].join(' ').toLowerCase().includes(q))
   pick.replaceChildren(...found.map(k=>new Option(master[k][0]+' · '+master[k][1],k)))
   $('count').textContent=t('species')+' · '+found.length
   $('correction').hidden=$('results').hidden=pick.disabled=!found.length
   if(!found.length)return
   const key=url.searchParams.get('species')||'panthera-leo'
   if(found.includes(key))pick.value=key
   choose()
   const exact=profiles[pick.value].find(r=>r[0].toLowerCase()===q)
   if(exact)render(exact)
  }
  pick.onchange=choose;filter.onchange=list;$('query').oninput=list
  $('draft').oninput=reset
  $('draft').onsubmit=e=>{
   e.preventDefault()
   for(const field of [$('proposal'),$('reason')]){
    if(!field.value.trim()){field.value='';field.reportValidity();return}
   }
   const [id,year,sid,page,type,locator]=selected
   const params=new URLSearchParams({title:'Inventory correction · '+id,body:[
    'Release v4.1 · '+id+' · '+year,'Series: '+pick.value,'Published closing: '+total(selected),
    sid+' · '+type+' p. '+page+' · '+locator,reports[sid].source_url,...(selected[8].length?['AR2025 · PDF p. '+selected[8][1]+' · '+selected[8][2]+' · '+selected[8][0],reports.AR2025.source_url]:[]),url.href,
    '',t('proposal'),$('proposal').value.trim(),'',t('reason'),$('reason').value.trim()].join('\n')})
   $('body').textContent=params.get('body')
   $('issue').href='https://github.com/LimaniBhavik/vantara-open-data/issues/new?'+params
   $('preview').hidden=false
  }
  list();$('panel').hidden=false
 }
 Promise.all(['/evidence.json','/portal.json'].map(path=>fetch(path).then(r=>r.json()))).then(start).catch(()=>{$('metrics').textContent=t('fail')})
})()
