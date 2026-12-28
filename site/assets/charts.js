(() => {
  'use strict';

  const el = id => document.getElementById(id);
  if (el('org-list')) {
    const list = el('org-list'), topic = el('org-topic'), query = el('org-search');
    document.querySelector('.net-controls').hidden = false;
    function filter() {
      let count = 0;
      for (const item of list.children) {
        item.hidden = (topic.value && item.dataset.topic !== topic.value) ||
          !item.textContent.toLowerCase().includes(query.value.toLowerCase().trim());
        if (!item.hidden) count++;
      }
      el('org-total').textContent = count ? count+' of '+list.children.length+' records' : 'No matching records. Reset the filters to see all sources.';
      list.scrollTop = 0;
    }
    topic.onchange = query.oninput = filter;
    el('org-reset').onclick = () => {topic.value = query.value = ''; filter(); topic.focus();};
    filter();
    return;
  }
  if (!el('explorer-status')) return;
  for (const [id,label] of Object.entries({'rescue-list':'Rescue accounts','transfer-list':'Transfer records','care-list':'Species care','time-list':'Recorded intervals','feed-results':'Daily source list'})) {
    const box = el(id);
    box.tabIndex = 0;
    box.setAttribute('role','region');
    box.setAttribute('aria-label',label);
  }
  const num = n => Number(n).toLocaleString('en-IN');
  const yearText = y => y.replace(/-(\d{2})$/, '–$1');
  const countText = (n, noun) => num(n) + ' ' + (n === 1 ? noun : noun.endsWith('entry') ? noun.slice(0, -1) + 'ies' : noun + 's');
  const sorted = items => Array.from(new Set(items.filter(Boolean))).sort((a, b) => a.localeCompare(b, 'en'));
  const words = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function action(label, onClick, cls) {
    const button = element('button', null, cls);
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.addEventListener('click', onClick);
    return button;
  }
  function source(url, label, page) {
    const a = element('a', label + ' ↗', 'wd-source');
    try {
      const dest = new URL(url);
      if (dest.protocol !== 'https:') throw new Error();
      if (page && /^\d+$/.test(page)) dest.hash = 'page=' + page;
      a.href = dest.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    } catch {
      return element('span', label);
    }
    return a;
  }
  function cite(row) {
    const page = /PDF p\.\s*(\d+)/i.exec(row.locator);
    return source(row.source_url, row.record_id + ' · ' + row.locator, page && page[1]);
  }
  // SVG attributes keep bar lengths independent of inline style permissions.
  function bar(value, max, vertical = false) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const percent = Math.max(0, Math.min(100, value / Math.max(max, 1) * 100));
    const rect = document.createElementNS(svg.namespaceURI, 'rect');
    rect.setAttribute('width', vertical ? 100 : percent);
    rect.setAttribute('height', vertical ? percent : 100);
    rect.setAttribute('y', vertical ? 100 - percent : 0);
    svg.append(rect);
    return svg;
  }
  function bars(container, entries, selected, choose, unit) {
    const max = Math.max(1, ...entries.map(entry => entry.amount));
    container.replaceChildren(...entries.map(({label, key, amount}) => {
      const btn = action(label + ', ' + countText(amount, unit), () => choose(key), 'wd-bar');
      btn.setAttribute('aria-pressed', String(selected === key));
      btn.append(element('span', label), bar(amount, max), element('b', num(amount)));
      return btn;
    }));
  }
  function grouped(rows, key) {
    const map = new Map();
    for (const row of rows) map.set(row[key], (map.get(row[key]) || 0) + 1);
    return Array.from(map, ([name, amount]) => ({key: name, label: name, amount}))
      .sort((a, b) => b.amount - a.amount || a.label.localeCompare(b.label));
  }
  function pressed(container, current, values) {
    Array.from(container.children).forEach((button, index) => {
      button.setAttribute('aria-pressed', String(values[index] === current));
    });
  }
  function inventory({species_year: rows, annual_reports: reports}) {
    const search = el('species-search');
    const select = el('species-select');
    const year = el('inventory-year');
    const reportFor = new Map(reports.map(r => [r.source_id, r]));
    const years = sorted(reports.map(r => r.year));
    const byYear = new Map(reports.map(r => [r.year, r]));
    for (const report of reports) {
      if (report.source_id === 'CZA2025') byYear.set(report.year, report);
    }
    const groups = new Map();
    for (const row of rows) {
      if (!groups.has(row.series_id)) groups.set(row.series_id, []);
      groups.get(row.series_id).push(row);
    }
    const choices = Array.from(groups, ([key, group]) => {
      const latest = group[group.length - 1];
      const label = latest.species + (latest.scientific_name ? ' · ' + latest.scientific_name : '');
      return {key, label, terms: words(group.map(r => r.species + ' ' + r.scientific_name).join(' '))};
    }).sort((a, b) => a.label.localeCompare(b.label));
    const start = groups.has('panthera-pardus') ? 'panthera-pardus' : choices[0].key;
    let current = start;
    years.slice().reverse().forEach(y => year.add(new Option(yearText(y), y)));
    year.value = years.find(y => y === '2023-24') || years[years.length - 1];
    function evidence(y, row) {
      pressed(el('year-chart'), y, years);
      const report = row ? reportFor.get(row.source_id) : byYear.get(y);
      const target = el('year-evidence');
      const heading = row ? row.species + ' · ' + num(row.closing) + ' at close' : 'No matching entry';
      target.replaceChildren(element('b', yearText(y) + ' · ' + heading));
      if (row) {
        const pageName = row.page_type.toLowerCase() === 'pdf' ? 'PDF' : 'Printed';
        target.append(element('p', row.locator + (row.review_note ? ' · ' + row.review_note : '')));
        target.append(source(report.source_url, (report.source_id === 'CZA2025' ? 'Central Zoo Authority' : report.source_id) + ' · ' + pageName + ' p. ' + row.page,
          pageName === 'PDF' ? row.page : null));
      } else {
        target.append(element('p', 'The available extract has no closing count for this label.'),
          source(report.source_url, 'View ' + yearText(y) + ' report'));
      }
      if (report.source_id === 'AR2024') target.append(source('https://cms.vantara.in/uploads/AR_GZRRC_2023_2024_294664e9d5.pdf','Official GZRRC edition'));
      if (report.archive_url) target.append(source(report.archive_url, 'Archived inventory', row ? String(Number(row.page) + 1) : null));
      if (report.notes && (report.coverage !== 'reconciled' || !row)) {
        target.append(element('p', report.notes, 'wd-small'));
      }
    }
    function timeline(pickYear) {
      const series = groups.get(current);
      el('species-panel').hidden = !series;
      if (!series) return;
      const latest = series[series.length - 1];
      el('species-name').textContent = latest.species;
      el('scientific-name').textContent = latest.scientific_name;
      const max = Math.max(...series.map(r => Number(r.closing)));
      const points = years.map(y => series.find(r => r.year === y && r.closing.trim() !== ''));
      el('year-chart').replaceChildren(...points.map((row, i) => {
        const y = years[i];
        const status = (row || byYear.get(y)).coverage;
        const note = status === 'reviewed_with_exclusion' ? 'See note' : status === 'date_conflict' ? 'Date issue' : '';
        const value = row ? num(row.closing) : 'No row';
        const btn = action([yearText(y), value, note, 'View evidence'].filter(Boolean).join(', '),
          () => evidence(y, row), 'wd-year');
        const track = element('span', null, 'wd-track');
        if (row) track.append(bar(Number(row.closing), max, true));
        else track.classList.add('wd-gap');
        if (note) btn.classList.add('wd-caution');
        btn.append(element('b', value), track, element('span', yearText(y)), element('small', note));
        return btn;
      }));
      const y = pickYear || [...years].reverse().find(y => series.some(r => r.year === y && r.coverage === 'reconciled')) || latest.year;
      evidence(y, points[years.indexOf(y)]);
    }
    function ranks() {
      const relevant = rows.filter(r => r.year === year.value && r.closing.trim() !== '');
      const entries = relevant.sort((a, b) => Number(b.closing) - Number(a.closing)).slice(0, 6)
        .map(r => ({key: r.series_id, label: r.species, amount: Number(r.closing)}));
      bars(el('inventory-rank'), entries, current, id => {
        search.value = '';
        current = id;
        options(year.value);
        select.focus();
      }, 'animal');
      el('rank-caption').textContent = 'Showing ' + entries.length + ' of ' + countText(relevant.length, 'row') +
        ' in this extract. ' + (byYear.get(year.value).notes || '');
    }
    function options(pickYear) {
      const query = words(search.value).split(' ');
      const matches = choices.filter(c => query.every(q => c.terms.includes(q)));
      if (!matches.some(c => c.key === current)) current = matches.length ? matches[0].key : '';
      select.replaceChildren(...matches.map(c => new Option(c.label, c.key)));
      select.disabled = !matches.length;
      select.value = current;
      el('species-count').textContent = matches.length
        ? num(matches.length) + ' of ' + num(choices.length) + ' species labels · ' + countText(groups.get(current).length, 'year') + ' with entries'
        : 'No matching labels. Try a shorter name or reset the search.';
      timeline(pickYear);
      ranks();
    }
    search.addEventListener('input', () => options());
    select.addEventListener('change', () => { current = select.value; options(); });
    year.addEventListener('change', ranks);
    el('species-reset').addEventListener('click', () => {
      search.value = '';
      current = start;
      options();
      search.focus();
    });
    options();
  }

  // Natural Earth uses country label points. No animal locations or routes are stored.
  function countryMap(labels, layers, selector, choose) {
    const svg = el('geo-plot');
    const points = new Map(labels.map(p => [p.country, p]));
    const tabs = [...el('geo-layers').querySelectorAll('button')];
    let layer = layers[0];
    const ns = 'http://www.w3.org/2000/svg';
    function shape(name, attrs, text) {
      const node = document.createElementNS(ns, name);
      Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
      if (text !== undefined) node.textContent = text;
      return node;
    }
    function render() {
      const country = selector.value;
      const selected = layer.entries.find(r => r.key === country);
      const zoom = el('geo-zoom').checked;
      const items = layer.entries.map(r => {
        const p = points.get(r.key);
        return {...r, x: 180 + Number(p.longitude), y: 87 - Number(p.latitude)};
      });
      const active = items.find(r => r.key === country);
      const size = zoom && active ? 66 : 360;
      const height = size * 150 / 360;
      const dx = size < 360 ? Math.max(0, Math.min(360 - size, active.x - size / 2)) : 0;
      const dy = size < 360 ? Math.max(0, Math.min(150 - height, active.y - height / 2)) : 0;
      svg.setAttribute('viewBox', [dx, dy, size, height].join(' '));
      svg.setAttribute('aria-label', layer.name + ' by country');
      const marks = el('geo-points');
      marks.replaceChildren();
      tabs.forEach((b,i) => b.setAttribute('aria-pressed', String(layer === layers[i])));
      el('geo-zoom').disabled = !active;
      const total = items.reduce((n, r) => n + r.amount, 0);
      el('geo-heading').textContent = selected ? country : layer.name;
      el('geo-stat').textContent = selected ? countText(selected.amount, layer.unit) :
        countText(total, layer.unit) + ' · ' + num(items.length) + (items.length === 1 ? ' country' : ' countries');
      el('geo-note').textContent = country && !selected ?
        'No ' + layer.unit + ' for ' + country + ' in this selection. ' + layer.note : layer.note;
      const list = el('geo-list');
      list.replaceChildren();
      const add = item => {
        const {x,y,key,amount}=item;
        const label = key + ' · ' + countText(amount, layer.unit);
        const button = action(label, () => {
          choose(key);
          const target = [...list.children].find(b => b.dataset.country === key);
          if (target) target.focus({preventScroll:true});
        }, 'geo-country');
        button.dataset.country = key;
        button.setAttribute('aria-pressed', String(country === key));
        button.append(element('span', key),element('b',num(amount)));
        list.append(button);
        if (x < dx || x > dx + size || y < dy || y > dy + height) return;
        const g = shape('g', {transform:'translate(' + x + ' ' + y + ') scale(' + size / 360 + ')',
          role:'button', tabindex:0, 'aria-label':label, 'aria-pressed':String(country===key)});
        g.append(shape('title', {}, label));
        const r = layer === layers[2] && size === 360 ? 2.25 : 4.5;
        g.append(shape('circle',{r:r+2.4,class:'geo-halo'}),shape('circle',{r,class:'geo-dot'}));
        if (r > 3) {
          g.append(shape('text',{x:0,y:1.45,'text-anchor':'middle',class:'geo-number'},String(amount)));
          const anchor = x > dx + size * .7 ? 'end' : 'start';
          g.append(shape('text',{x:anchor === 'end' ? -7 : 7,y:1.6,'text-anchor':anchor,class:'geo-name'},key));
        }
        g.addEventListener('click',()=>choose(key));
        g.addEventListener('keydown',e=>{
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            choose(key);
            [...marks.children].find(n => n.getAttribute('aria-label') === label)?.focus({preventScroll:true});
          }
        });
        marks.append(g);
      };
      items.forEach(add);
      if (active) {
        const currentMark = [...marks.children].find(g => g.getAttribute('aria-pressed') === 'true');
        if (currentMark) marks.append(currentMark);
      }
    }
    tabs.forEach((tab,i)=>tab.addEventListener('click',()=>{
      layer = layers[i];
      el('geo-zoom').checked = false;
      choose('');
    }));
    el('geo-zoom').addEventListener('change',render);
    return render;
  }

  function countries({rescues, transfers, country_labels, care_intervals}) {
    const selector = el('country-select');
    const associated = r => [r.rescue_country, r.transfer_from, r.return_country];
    sorted([...rescues.flatMap(associated), ...transfers.map(r => r.country_of_origin)])
      .forEach(value => selector.add(new Option(value, value)));
    const rescueCounts = grouped(rescues.filter(r => r.rescue_country), 'rescue_country');
    const transferCounts = grouped(transfers, 'country_of_origin');
    const drawMap = countryMap(country_labels, [
      {name:'Rescue locations', entries:rescueCounts, unit:'account',
        note:'Venezuela records mission participation only. One account may cover a group. Select a country to read the accounts.'},
      {name:'Documented returns', entries:grouped(rescues.filter(r => r.return_country),'return_country'), unit:'return',
        note:'An animal may return to managed care or continue rehabilitation elsewhere.'},
      {name:'Acquisition origins', entries:transferCounts, unit:'acquisition entry',
        note:'Selected 2023–24 entries by reported country of origin. These records do not identify a rescue location.'},
      {name:'Transfer origins', entries:grouped(rescues.filter(r => r.transfer_from),'transfer_from'), unit:'account',
        note:'Departure country for documented moves, including domestic transfers. For example, animals rescued in Bahrain travelled from the UAE.'}
    ], selector, choose);
    const more = el('transfer-more');
    let limit = 4;
    function render() {
      const c = selector.value;
      drawMap();
      const cases = rescues.filter(r => !c || associated(r).includes(c));
      const acquisitions = transfers.filter(r => !c || r.country_of_origin === c);
      pressed(el('rescue-chart'), c, rescueCounts.map(r => r.key));
      pressed(el('transfer-chart'), c, transferCounts.map(r => r.key));
      el('country-summary').textContent = (c || 'All countries') + ' · ' +
        countText(cases.length, 'linked rescue case') + ' · ' +
        countText(acquisitions.length, 'acquisition row');
      const rescueList = el('rescue-list');
      rescueList.replaceChildren();
      if (!cases.length) rescueList.append(element('p', 'No linked rescue case in this selection.', 'wd-empty'));
      for (const row of cases) {
        const article = element('article', null, 'wd-record');
        const points = [row.rescue_country ? 'Rescue in ' + row.rescue_country : 'Rescue country unspecified'];
        if (row.transfer_from) points.push('Transfer from ' + row.transfer_from);
        if (row.return_country) points.push('Return to ' + row.return_country);
        article.append(element('h4', row.subject), element('small', [row.species, row.event_date].filter(Boolean).join(' · ')),
          element('p', points.join(' · '), 'wd-strong'), element('p', row.context));
        const stay = care_intervals.find(t => t.rescue_id === row.record_id && t.time_type === "reported_stay");
        if (stay) {
          const link = element('a', 'About ' + stay.amount + ' months in care · See timing ↓', 'wd-source');
          link.href = '#timing';
          article.append(link);
        } else {
          const milestone = care_intervals.find(t => t.rescue_id === row.record_id);
          if (milestone) {
            const caption = milestone.time_type === 'platform_habituation_duration' ? ' of platform adjustment' : milestone.time_type === 'seizure_to_transfer' ? ' from seizure to transfer' : milestone.time_type === 'pre_transfer_care' ? ' of care before transfer' : ' to a field care milestone';
            const link = element('a', !milestone.amount ? 'Observation before transfer · See timing ↓' : (milestone.precision === 'upper_bound' ? 'Within ' : '')+milestone.amount+' '+milestone.unit+caption+' · See timing ↓','wd-source');
            link.href = '#timing';
            article.append(link);
          }
          article.append(element('small', 'Length of stay unavailable'));
        }
        if (row.duration_days) article.append(element('p', row.duration_days + ' days · ' + row.duration_context));
        article.append(cite(row));
        rescueList.append(article);
      }
      const transferList = el('transfer-list');
      transferList.replaceChildren();
      if (!acquisitions.length) transferList.append(element('p', 'No selected acquisition row for this country.', 'wd-empty'));
      for (const row of acquisitions.slice(0, limit)) {
        const article = element('article', null, 'wd-record wd-acq');
        article.append(element('h4', row.species + ' · ' + row.country_of_origin),
          element('strong', countText(Number(row.animals), 'animal')),
          element('i', row.scientific_name), cite(row));
        transferList.append(article);
      }
      more.hidden = acquisitions.length <= 4;
      more.textContent = limit >= acquisitions.length ? 'Show fewer transfers' :
        'Show more transfers (' + (acquisitions.length - limit) + ' left)';
    }
    function choose(c) {
      selector.value = c === selector.value ? '' : c;
      limit = 4;
      render();
    }
    bars(el('rescue-chart'), rescueCounts, '', choose, 'case');
    bars(el('transfer-chart'), transferCounts, '', choose, 'row');
    selector.addEventListener('change', () => { limit = 4; render(); });
    el('country-reset').addEventListener('click', () => { choose(''); selector.focus(); });
    more.addEventListener('click', () => {
      limit = more.textContent.startsWith('Show fewer') ? 4 : limit + 8;
      render();
    });
    render();
  }

  function intervals({care_intervals: rows, care, observations}) {
    const evidence = new Map(care.concat(observations).map(r => [r.record_id || r.observation_id, r]));
    const type = el('time-type'), species = el('time-species');
    const label = {
      pre_transfer_observation:'Observation before transfer', pre_transfer_quarantine:'Quarantine before transfer', seizure_to_transfer:'Seizure to transfer', field_care_milestone:'Field care milestone', pre_transfer_care:'Care before transfer', rescue_to_repatriation:'Rescue to repatriation', reported_stay:'Reported stay', follow_up:'Follow-up', observation_session:'Observation session',
      platform_habituation_duration:'Adjustment to training platform', behaviour_study:'Behaviour study', supported_housing:'Supported housing', housing_milestone:'Housing milestone',
      pre_release_observation:'Pre-release observation', quarantine:'Quarantine', treatment:'Treatment'
    };
    for (const r of rows) label[r.time_type] ||= r.time_type.replaceAll("_"," ");
    for (const key of sorted(rows.map(r => r.time_type))) type.add(new Option(label[key],key));
    for (const name of sorted(rows.map(r => r.species))) species.add(new Option(name,name));
    function describe(r) {
      if (!r.amount) return r.unit === 'weeks' ? 'Several weeks' : 'Months, length unspecified';
      if (r.precision === 'lower_bound') return 'More than ' + r.amount + ' ' + r.unit;
      if (r.precision === 'upper_bound') return 'Within ' + r.amount + ' days';
      if (r.precision === 'checkpoint') return 'By ' + r.unit.split(' ')[0] + ' ' + r.amount;
      return (r.precision === 'approximate' ? 'About ' : '') + r.amount + ' ' + r.unit;
    }
    function render() {
      const filtered = rows.filter(r => (!type.value || type.value === r.time_type) && (!species.value || species.value === r.species));
      el('time-count').textContent = filtered.length ? countText(filtered.length,'record') : 'No matching records. Try another selection.';
      el('time-list').replaceChildren(...filtered.map(r => {
        const row = element('article',null,'period-row');
        const info = element('div');
        const ref = evidence.get(r.record_id);
        info.append(element('h4',r.species + ' · ' + label[r.time_type]),element('small',r.subject + ' · ' + r.country),
          element('p',ref.context || ref.notes),cite(r));
        row.append(element('b',describe(r)),info);
        return row;
      }));
    }
    for (const r of rows.filter(t => t.time_type === 'reported_stay')) {
      const card = element('article',null,'wd-panel');
      card.append(element('small',r.species + ' · ' + r.subject),element('h3',describe(r)),
        element('p',evidence.get(r.record_id).context),cite(r));
      el('stay-cards').append(card);
    }
    type.addEventListener('change',render);
    species.addEventListener('change',render);
    el('time-reset').addEventListener('click',()=>{ type.value = species.value = ''; render(); });
    render();
  }

  const names = {
    shared_enclosure_area_approx: 'Shared enclosure area · approximate',
    reported_stay_approx: 'Reported stay · approximate',
    behaviour_observation_duration: 'Behaviour observation period',
    recovery_milestone_day: 'Mobility check',
    climbing_milestone_week: 'Climbing check',
    supplementary_feeding_milestone_week: 'Supplementary feeding check',
    recovery_follow_up_week: 'Recovery follow-up',
    pre_release_quarantine_duration: 'Pre-release quarantine',
    pre_release_observation_duration: 'Pre-release observation',
    pre_release_preparation: 'Pre-release preparation',
    follow_up_interval: 'Follow-up interval'
  };
  function topic(row) {
    if (/pre_release|wild_release/.test(row.metric)) return 'Release programmes';
    if (/follow_up|milestone|duration|reported_stay/.test(row.metric)) return 'Timing and recovery';
    if (/feeding|food|feeder|foraging/.test(row.metric)) return 'Food and feeding';
    if (/housing|enclosure|enrichment/.test(row.metric)) return 'Housing and enrichment';
    return 'Group and care context';
  }
  function careRecords({care, observations}) {
    // Keep the original observation IDs when displaying earlier measurements alongside care.csv.
    const prior = observations.filter(r =>
      /^(housing_layout|.*enclosure_dimensions|enrichment|reported_foods|feeding_frequency|rotating_enrichment_foods|care_context)$/.test(r.metric)
    ).map(r => ({
      record_id: r.observation_id, subject: r.subject_label, metric: r.metric,
      species: {SRC101: 'Tiger', SRC102: 'Ring-tailed lemur', SRC103: 'Hamadryas baboon', SRC104: 'Lion'}[r.source_id],
      value: r.value, unit: r.unit, context: r.notes, source_url: r.source_url, locator: r.source_locator
    }));
    care = care.concat(prior);
    const type = el('care-type');
    const species = el('care-species');
    const more = el('care-more');
    const categories = sorted(care.map(topic));
    categories.forEach(name => type.add(new Option(name, name)));
    sorted(care.map(r => r.species)).forEach(name => species.add(new Option(name, name)));
    const timing = el('care-timing');
    let limit = 4;
    let filtered = [];
    function records() {
      const page = filtered.slice(0, limit);
      el('care-summary').textContent = filtered.length ?
        'Showing ' + page.length + ' of ' + countText(filtered.length, 'record') : 'No records match both filters.';
      const list = el('care-list');
      list.replaceChildren();
      if (!page.length) list.append(element('p', 'Choose another topic or reset the filters.', 'wd-empty'));
      for (const row of page) {
        const article = element('article', null, 'wd-record');
        const label = names[row.metric] || row.metric.replace(/_/g, ' ').replace(/^./, ch => ch.toUpperCase());
        article.append(element('small', row.species + ' · ' + row.subject));
        if (row.metric === 'reported_stay_approx') {
          article.append(element('strong', 'Secondary source · approximate stay', 'wd-badge'));
        }
        const value = [row.value, row.unit].filter(Boolean).join(' ');
        article.append(element('h4', label), element('p', value, 'wd-value'),
          element('p', row.context), cite(row));
        if (row.unit === 'acres') {
          const sqft = row.value.split('–').map(v => num(Math.round(Number(v) * 43560))).join('–');
          article.append(element('small', 'Approx. ' + sqft + ' ft² · 43,560 ft² per acre'));
        }
        list.append(article);
      }
      more.hidden = filtered.length <= 4;
      more.textContent = page.length === filtered.length ? 'Show fewer records' : 'Show more records';
    }
    function apply(rebuild = false) {
      limit = 4;
      const matched = care.filter(row => !species.value || row.species === species.value);
      filtered = matched.filter(row => !type.value || topic(row) === type.value);
      if (rebuild) {
        el('care-profile').textContent = species.value || 'All species and groups';
        const uniqueSources = new Set(matched.map(r => r.source_url)).size;
        const group = matched.find(r => r.metric === 'reported_foods') || matched.find(r => /enclosure|housing/.test(r.metric)) || matched[0];
        timing.replaceChildren(element('b',countText(matched.length,'record')+' · '+countText(uniqueSources,'source')));
        if (group && species.value) timing.append(element('p', group.subject),element('p',group.value + (group.unit ? ' ' + group.unit : '')),cite(group));
        else timing.append(element('p','Select a species to see a care example and its source.'));
        const entries = categories.map(label => ({
          label, key: label, amount: matched.filter(row => topic(row) === label).length
        }));
        bars(el('care-chart'), entries, type.value, name => {
          type.value = type.value === name ? '' : name;
          apply();
        }, 'record');
      } else pressed(el('care-chart'), type.value, categories);
      records();
    }
    more.addEventListener('click', () => {
      limit = limit >= filtered.length ? 4 : limit + 6;
      records();
    });
    type.addEventListener('change', () => apply());
    species.addEventListener('change', () => { type.value = ''; apply(true); });
    el('care-reset').addEventListener('click', () => {
      type.value = species.value = '';
      apply(true);
      type.focus();
    });
    apply(true);
  }

  async function load() {
    const status = el('explorer-status');
    try {
      const response = await fetch('assets/explorer.json');
      if (!response.ok) throw new Error('Explorer unavailable');
      const data = await response.json();
      inventory(data);
      countries(data);
      intervals(data);
      const menu = el('week-species');
      for (const name of sorted(data.weekday_feeding.map(r=>r.species))) menu.add(new Option(name,name));
      menu.value = 'Leopard';
      function showWeek() {
        const entries = data.weekday_feeding.filter(r => r.species === menu.value);
        const sample = entries.find(r=>r.portion);
        el('week-note').textContent = (sample.component === 'produce' ? 'Produce only · ' : 'Meat rotation · ') + sample.portion;
        el('week-days').replaceChildren(...['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(day=>{
          const row = entries.find(r=>r.weekday === day);
          const item = element('div',null,!row ? 'absent' : row.component);
          item.append(element('small',day),element('strong',row ? row.food || 'Fast' : 'Unreported'));
          return item;
        }));
        el('week-cite').replaceChildren(cite(data.feeding.find(r=>r.record_id === sample.feeding_id)));
      }
      menu.onchange = showWeek;
      showWeek();
      for (const key of ['feeding','enclosures']) {
        const diet = key === 'feeding', box = el(key).querySelector('.evidence');
        const [species,category] = box.querySelectorAll('select'), list = box.querySelector('div');
        list.tabIndex = 0;
        list.setAttribute('role','region');
        list.setAttribute('aria-label',key+' records');
        function group(r) {
          if (diet) return r.subject.startsWith('Leelawati · ') ? 'Leelawati · daily menu' : r.subject;
          if (r.space_type === 'plan_average') return 'Master plan averages';
          if (r.status === 'planned') return 'Proposed designs';
          return r.space_type === 'facility' ? 'Whole facilities' : 'Animal spaces';
        }
        if (diet) category.add(new Option('All reports',''));
        for (const g of new Set(data[key].map(group))) category.add(new Option(g,g));
        const matching = new Map(diet ? data.feeding_matches.map(m => [m.feeding_id,m]) : []);
        function refresh() {
          const rows = data[key].filter(r => !category.value || group(r) === category.value ||
              matching.get(r.record_id)?.subject === category.value);
          const previous = species.value;
          species.length = 1;
          for (const s of sorted(rows.map(r => r.species))) species.add(new Option(s,s,false,s === previous));
          list.replaceChildren();
          for (const r of rows.filter(r => !species.value || r.species === species.value)) {
            const card = element('article');
            const area = [...new Set([r.area_low_sqft,r.area_high_sqft])].map(x=>Number(x).toLocaleString('en-US')).join('–');
            card.append(element('h3',r.species),element('small',r.subject),
              element('p',diet ? [r.foods,r.portion,r.frequency].filter(Boolean).join(' · ') : r.space_type.replaceAll('_',' ')+' · '+r.reported_measurement+' · ≈ '+area+' ft²'),
              element('p',r.context),cite(r));
            const match = matching.get(r.record_id);
            if (match) {
              card.querySelector('small').textContent = match.subject+' and 2023–24';
              card.append(element('p','Same foods and portions also documented in 2022–23.'),cite(match));
            }
            list.append(card);
          }
          box.querySelector('p').textContent = list.children.length+' records';
          list.scrollTop = 0;
        }
        category.onchange = species.onchange = refresh;
        refresh();
      }
      careRecords(data);
      document.querySelectorAll('.wild-data .wd-interactive').forEach(panel => { panel.hidden = false; });
      status.hidden = true;
    } catch {
      status.replaceChildren('The charts could not load. ', action('Try loading again', load, 'wd-reset'),
        ' or ', element('a', 'download the data'), '.');
      status.querySelector('button').textContent = 'Try again';
      status.querySelector('a').href = '#download';
    }
  }
  load();
})();
