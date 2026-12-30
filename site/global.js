'use strict'
const labels = {
  hub:'Wildlife Knowledge Hub|वन्यजीव ज्ञान केंद्र|વન્યજીવ જ્ઞાન કેન્દ્ર',
  title:'Global Wildlife Intelligence|वैश्विक वन्यजीव विश्लेषण|વૈશ્વિક વન્યજીવ વિશ્લેષણ',
  report:'Report sections|रिपोर्ट के भाग|અહેવાલના વિભાગો',
  both:'Both sections|दोनों भाग|બંને વિભાગો',
  caption:'Optional report title|वैकल्पिक शीर्षक|વૈકલ્પિક શીર્ષક',
  locations:'Country markers show account counts, not rescue sites|चिह्न देश के विवरणों की संख्या दिखाते हैं, सटीक स्थान नहीं|ચિહ્નો દેશની નોંધોની સંખ્યા દર્શાવે છે, ચોક્કસ સ્થળ નહીં',
  from:'From|से|થી',to:'Through|तक|સુધી',
  metric:'Chart|चार्ट|આલેખ',
  closing:'Year-end counts|वर्ष के अंत की संख्या|વર્ષના અંતની સંખ્યા',
  delta:'Change from previous year|पिछले वर्ष से बदलाव|ગયા વર્ષથી ફેરફાર',
  missing:'— = missing data|— = डेटा अनुपलब्ध|— = ડેટા ઉપલબ્ધ નથી',
  intro:'Compare 887 inventory profiles and explore 35 rescue accounts. Names and citations retain their original wording.|887 सूची प्रविष्टियों की तुलना करें और बचाव के 35 विवरण देखें। नाम और संदर्भ मूल भाषा में हैं।|યાદીની 887 નોંધોની સરખામણી કરો અને બચાવની 35 નોંધો જુઓ. નામ અને સંદર્ભ મૂળ ભાષામાં છે.',
  download:'Download report (HTML)|रिपोर्ट डाउनलोड करें (HTML)|અહેવાલ ડાઉનલોડ કરો (HTML)',
  print:'Print / Save PDF|प्रिंट करें / PDF सहेजें|પ્રિન્ટ કરો / PDF સાચવો',
  compare:'01　Species comparison|01　प्रजातियों की तुलना|01　પ્રજાતિઓની સરખામણી',
  hint:'Year-end counts by inventory name. A dash means no record. Search in English or by scientific name.|सूची के नाम के अनुसार वर्ष के अंत की संख्या। डैश का अर्थ है रिकॉर्ड उपलब्ध नहीं है। अंग्रेज़ी या वैज्ञानिक नाम से खोजें।|યાદીમાંના નામ પ્રમાણે વર્ષના અંતની સંખ્યા. ડૅશ એટલે નોંધ ઉપલબ્ધ નથી. અંગ્રેજી અથવા વૈજ્ઞાનિક નામથી શોધો.',
  scope:'2020–21 has conflicting dates. The 2024–25 inventory excludes one possible duplicate. Compare only years with records for both profiles.|2020–21 की तारीखों में अंतर है। 2024–25 की एक संभावित दोहरी प्रविष्टि हटाई गई है। केवल उन वर्षों की तुलना करें जिनमें दोनों के रिकॉर्ड हैं।|2020–21ની તારીખોમાં વિસંગતતા છે. 2024–25ની એક સંભવિત પુનરાવર્તિત નોંધ બાકાત છે. બંનેની નોંધ હોય તે વર્ષોની જ સરખામણી કરો.',
  countries:'02　Rescue countries|02　बचाव के देश|02　બચાવના દેશો',
  definition:'Independent of the comparison above. Counts refer to accounts, which can include multiple animals. Rescue location may differ from origin.|ऊपर की तुलना से स्वतंत्र। एक विवरण में कई जानवर हो सकते हैं। बचाव का देश मूल देश से अलग हो सकता है।|ઉપરની સરખામણીથી સ્વતંત્ર. એક નોંધમાં અનેક પ્રાણીઓ હોઈ શકે છે. બચાવનો દેશ મૂળ દેશથી અલગ હોઈ શકે છે.',
  credit:'Independent research · Sources|स्वतंत्र शोध · स्रोत|સ્વતંત્ર સંશોધન · સ્રોતો',
  quality:'Data quality|डेटा की गुणवत्ता|ડેટાની ગુણવત્તા',
  data:'Download data|डेटा डाउनलोड करें|ડેટા ડાઉનલોડ કરો',
  search:'Search|खोजें|શોધો', species:'Species|प्रजाति|પ્રજાતિ', year:'Year|वर्ष|વર્ષ',
  empty:'No matches|कोई परिणाम नहीं|કોઈ પરિણામ નથી',
  accounts:'Accounts|विवरण|નોંધો', all:'All|सभी|બધા', unknown:'Unknown|अज्ञात|અજ્ઞાત',
  India:'India|भारत|ભારત', Mexico:'Mexico|मेक्सिको|મેક્સિકો', Slovakia:'Slovakia|स्लोवाकिया|સ્લોવાકિયા',
  Bahrain:'Bahrain|बहरीन|બહેરીન', Tunisia:'Tunisia|ट्यूनीशिया|ટ્યુનિશિયા',
  Venezuela:'Venezuela|वेनेज़ुएला|વેનેઝુએલા', 'South Africa':'South Africa|दक्षिण अफ्रीका|દક્ષિણ આફ્રિકા',
  fail:'Check your connection and reload.|कनेक्शन जाँचें और फिर से लोड करें।|કનેક્શન તપાસો અને ફરી લોડ કરો.'
}
const $ = id => document.getElementById(id)
const params = new URLSearchParams(location.search)
const languages = ['en','hi','gu']
let preferred
try { preferred = localStorage.getItem('vod-lang') } catch {}
let language = params.get('lang') || preferred || navigator.language.split('-')[0]
if (!languages.includes(language)) language = 'en'
$('lang').value = language
const t = key => labels[key].split('|')[languages.indexOf(language)]
const number = n => Number(n).toLocaleString(language+'-IN')
function add(parent,tag,text='') {
  const el = document.createElement(tag)
  el.textContent = text
  parent.append(el)
  return el
}
function link(parent,text,url) {
  const a = add(parent,'a',text)
  a.href = url
  return a
}
async function load(name) {
  const response = await fetch('/api/v2.8.0/'+name+'.json')
  if (!response.ok) throw Error(name)
  return response.json()
}

function start([profiles,years,rescues,reports,places]) {
  const sources = new Map(reports.map(r=>[r.source_id,r.source_url]))
  const periods = [...new Set(years.map(r=>r.year))].sort()
  const choices = ['panthera-pardus','panthera-tigris-tigris-bengal']
  let country = 'all'
  const countries = ['all',...new Set(rescues.map(r=>r.rescue_country || 'unknown'))]
  const rowsFor = key => rescues.filter(r=>key==='all' || (r.rescue_country || 'unknown')===key)

  for (const id of ['from','to']) {
    const el = $(id)
    periods.forEach(year=>el.add(new Option(year,year)))
    el.value = id==='from' ? periods[0] : periods.at(-1)
    el.onchange = () => {
      if ($('from').value > $('to').value) $(id==='from'?'to':'from').value = el.value
      compare()
    }
  }
  $('metric').onchange = compare
  function chart(selected,range) {
    const plot = $('plot')
    const delta = $('metric').value==='delta'
    add(plot,'h3',t(delta?'delta':'closing'))
    const legend = add(plot,'div')
    legend.className = 'legend'
    choices.forEach(id=>add(legend,'b',profiles.find(p=>p.series_id===id).common_name))
    const values = range.map(year=>choices.map(id=>{
      const get = y => selected.find(r=>r.year===y && r.series_id===id)?.closing
      const n = get(year), prior = get(periods[periods.indexOf(year)-1])
      if (!n || (delta && !prior)) return null
      return Number(n)-(delta?Number(prior):0)
    }))
    const limit = Math.max(1,...values.flat().map(Math.abs))
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 460 '+range.length*56)
    svg.setAttribute('role','img')
    const summary = []
    function draw(tag,attrs,content='') {
      const el = document.createElementNS(svg.namespaceURI,tag)
      for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value)
      el.textContent = content
      svg.append(el)
    }
    const zero = delta?245:80
    draw('line',{x1:zero,x2:zero,y1:0,y2:range.length*56,stroke:'#889e96'})
    range.forEach((year,i)=>{
      draw('text',{x:0,y:i*56+32},year)
      values[i].forEach((n,j)=>{
        const y = i*56+6+j*21
        const width = Math.abs(n)/limit*(delta?135:310)
        const label = n===null?'—':(delta && n>0?'+':'')+number(n)
        const x = n<0?zero-width:zero
        draw('rect',{x,y,width,height:14,rx:3,fill:j?'#b65a19':'#127766'})
        draw('text',{x:n<0?x-4:x+width+4,y:y+12,'text-anchor':n<0?'end':'start'},label)
        summary.push(year+' '+legend.children[j].textContent+' '+label)
      })
    })
    svg.setAttribute('aria-label',summary.join(', '))
    plot.append(svg)
    add(plot,'p',t('missing'))
  }
  function map() {
    const svg = $('pins')
    svg.replaceChildren()
    for (const key of countries.filter(k=>!['all','unknown'].includes(k))) {
      const place = places.find(p=>p.country===key)
      if (!place) continue
      const group = document.createElementNS(svg.namespaceURI,'g')
      group.setAttribute('transform','translate('+(180+Number(place.longitude))+' '+(87-Number(place.latitude))+')')
      group.classList.toggle('active',key===country)
      for (const name of ['circle','text','title']) {
        const el = document.createElementNS(svg.namespaceURI,name)
        if (name==='circle') el.setAttribute('r',key==='India'?7:5)
        else el.textContent = (name==='title'?t(key)+' · ':'')+number(rowsFor(key).length)
        group.append(el)
      }
      group.onclick = () => {country=key;showCases()}
      svg.append(group)
    }
  }
  function compare() {
    const box = $('comparison')
    box.replaceChildren()
    $('plot').replaceChildren()
    $('download').disabled = $('print').disabled = choices.includes('') && $('scope').value!=='countries'
    if (choices.includes('')) return void add(box,'p',t('empty'))
    const selected = years.filter(r=>choices.includes(r.series_id))
    const range = periods.filter(y=>y>=$('from').value && y<=$('to').value)
    chart(selected,range)
    const max = Math.max(1,...selected.map(r=>Number(r.closing)))
    const table = add(box,'table')
    const head = add(add(table,'thead'),'tr')
    add(head,'th',t('year')).scope = 'col'
    for (const id of choices) {
      const profile = profiles.find(p=>p.series_id===id)
      const col = add(head,'th')
      col.scope = 'col'
      link(col,profile.common_name,profile.profile_url)
      add(col,'br')
      add(col,'i',profile.inventory_name)
    }
    const body = add(table,'tbody')
    for (const year of range) {
      const row = add(body,'tr')
      add(row,'th',year).scope = 'row'
      for (const id of choices) {
        const record = selected.find(r=>r.series_id===id && r.year===year)
        const cell = add(row,'td')
        if (!record || record.closing==='') {cell.textContent='—'; continue}
        add(cell,'b',number(record.closing))
        const meter = add(cell,'meter')
        meter.max = max
        meter.value = Number(record.closing)
        meter.setAttribute('aria-hidden','true')
        const a = link(cell,record.source_id+' · '+record.page,sources.get(record.source_id))
        a.title = record.locator
      }
    }
  }

  function selectors() {
    $('selectors').replaceChildren()
    for (const i of [0,1]) {
      const col = add($('selectors'),'div')
      const search = add(add(col,'label',t('search')+' '+(i+1)),'input')
      search.type = 'search'
      const select = add(add(col,'label',t('species')+' '+(i+1)),'select')
      function filter() {
        const term = search.value.trim().toLowerCase()
        const options = profiles.filter(p=>[p.common_name,p.inventory_name,p.series_id].some(s=>s.toLowerCase().includes(term)))
        select.replaceChildren(...options.map(p=>new Option(p.common_name+' · '+p.inventory_name,p.series_id)))
        if (options.some(p=>p.series_id===choices[i])) select.value = choices[i]
        choices[i] = select.value
        compare()
      }
      search.oninput = filter
      select.onchange = () => {choices[i]=select.value; compare()}
      filter()
    }
  }

  function showCases() {
    map()
    const rows = rowsFor(country)
    for (const button of $('filters').children) button.setAttribute('aria-pressed',button.value===country)
    $('count').textContent = t(country)+' · '+t('accounts')+' '+number(rows.length)+' / '+number(rescues.length)
    $('cases').replaceChildren()
    for (const r of rows) {
      const row = add($('cases'),'div')
      row.className = 'case'
      add(row,'span',r.species+' · '+r.subject)
      add(row,'b',t(r.rescue_country || 'unknown'))
      add(row,'time',r.event_date || '—')
      link(row,r.record_id+' ↗',r.source_url).title = r.locator
    }
    $('cases').scrollTop = 0
  }

  function render() {
    try { localStorage.setItem('vod-lang',language) } catch {}
    document.documentElement.lang = language
    document.title = t('title')+' · Vantara Open Data'
    document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t))
    selectors()
    $('filters').replaceChildren()
    countries.forEach(key=>{
      const button = add($('filters'),'button',t(key)+' · '+number(rowsFor(key).length))
      button.value = key
      button.onclick = () => {country=key;showCases()}
    })
    showCases()
    $('loading').hidden = true
    document.querySelector('article').hidden = false
  }
  $('lang').onchange = () => {
    language = $('lang').value
    history.replaceState(null,'','?lang='+language)
    render()
  }
  $('caption').oninput = () => {$('custom').textContent = $('caption').value}
  $('scope').onchange = () => {
    document.querySelector('article').dataset.scope = $('scope').value
    compare()
  }
  $('print').onclick = () => window.print()
  const landData = fetch('/assets/land.svg').then(response=>response.ok?response.text():null).catch(()=>null)
  $('download').onclick = async () => {
    const report = document.querySelector('article').cloneNode(true)
    if ($('scope').value!=='both') {
      report.querySelectorAll('section')[$('scope').value==='compare'?1:0].remove()
      report.querySelector('[data-t=intro]').remove()
    }
    const land = report.querySelector('.world img')
    if (land) {
      const svg = await landData
      if (svg) land.src = 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
      else report.querySelector('.world').remove()
    }
    report.querySelectorAll('.tools').forEach(el=>el.remove())
    report.querySelectorAll('a').forEach(a=>a.setAttribute('href',a.href))
    const css = Array.from(document.styleSheets[0].cssRules,r=>r.cssText).join('\n')
    const html = '<!doctype html><html lang="'+language+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+document.title+'</title><style>'+css+' #cases{max-height:none;overflow:visible}</style><main>'+report.outerHTML+'</main></html>'
    const url = URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}))
    const a = link(document.body,'',url)
    a.download = 'vantara-'+language+'-'+country+'-v2.8.0.html'
    a.click()
    a.remove()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
  }
  render()
}
Promise.all(['species_master','species_year','rescues','annual_reports','country_labels'].map(load))
  .then(start).catch(error=>{$('loading').textContent=t('fail');console.error(error)})
