(() => {
  const byId = id => document.getElementById(id)
  const [history, profiles] = JSON.parse(byId('snapshots').content.textContent)
  const releases = Object.keys(history).sort((a,b) => b.localeCompare(a, 'en', {numeric:true}))
  const current = releases.shift()
  const baseline = byId('baseline'), measure = byId('measure')
  const group = byId('group'), gap = byId('gap'), query = byId('species-query')
  const node = (tag, text, parent) => {
    const el = document.createElement(tag)
    el.textContent = text
    parent.append(el)
    return el
  }
  releases.forEach(v => baseline.add(new Option(v,v)))
  function compare() {
    const bars = byId('bars')
    bars.replaceChildren()
    const percentages = [current,baseline.value].map(version => {
      const values = history[version][measure.value]
      if (!values || !values[1]) {
        node('p',version+' · No comparable records',bars)
        return null
      }
      const [count,total] = values
      const percent = count*100/total
      const row = node('div','',bars)
      row.className = 'reading'
      node('a',version,row).href = '/data/'+version+'/data_quality.csv'
      node('b',count+' / '+total+' · '+percent.toFixed(1)+'%',row)
      const bar = node('progress','',bars)
      bar.max = total
      bar.value = count
      bar.setAttribute('aria-label',version+' '+measure.selectedOptions[0].text)
      return percent
    })
    if (!percentages.includes(null)) {
      const delta = percentages[0]-percentages[1]
      node('strong',delta ? (delta>0?'+':'')+delta.toFixed(2)+' percentage points' : 'No change in coverage',bars)
    }
  }
  baseline.onchange = measure.onchange = compare
  compare()
  byId('comparison').hidden = false
  const groups = new Set(profiles.map(p=>p[5]))
  Array.from(groups).sort().forEach(g=>group.add(new Option(g,g)))
  let offset = 0
  const previous = byId('back-page'), next = byId('next-page')
  function render() {
    const q = query.value.trim().toLowerCase()
    const rows = profiles.filter(([id,name,latin,scope,taxon,category]) => {
      if (group.value && group.value !== category) return false
      if (![name,latin,id].some(s=>s.toLowerCase().includes(q))) return false
      const photo = scope === 'unresolved'
      return {photo, taxon:!taxon, missing:photo || !taxon,
              indirect:!photo && scope !== 'exact name', all:true}[gap.value]
    })
    const list = byId('records')
    list.replaceChildren()
    byId('matches').textContent = rows.length ?
      (offset+1)+'–'+Math.min(offset+10,rows.length)+' of '+rows.length+' profiles' : 'No profiles match these filters.'
    rows.slice(offset,offset+10).forEach(([id,name,latin,scope,taxon])=>{
      const row = node('div','',list)
      row.className = 'record'
      node('a',name+' · '+latin,row).href = '/species/'+id
      node('span',scope === 'unresolved' ? 'Missing photo' : 'Photo · '+scope,row)
      if (taxon && taxon.startsWith('https://')) node('a','Taxon ↗',row).href = taxon
      else node('span','Missing taxon link',row)
    })
    previous.disabled = offset === 0
    next.disabled = offset+10 >= rows.length
  }
  query.oninput = group.onchange = gap.onchange = () => {offset=0;render()}
  previous.onclick = () => {offset-=10;render()}
  next.onclick = () => {offset+=10;render()}
  render()
  byId('gaps').hidden = false
})()
