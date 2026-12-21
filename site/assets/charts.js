(() => {
  'use strict';

  const el = id => document.getElementById(id);
  if (!el('explorer-status')) return;
  const num = n => Number(n).toLocaleString('en-IN');
  const yearText = y => y.replace(/-(\d{2})$/, '–$1');
  const countText = (n, noun) => num(n) + ' ' + noun + (n === 1 ? '' : 's');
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
        const note = status === 'partial' ? 'Partial' : status === 'date_conflict' ? 'Date issue' : '';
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

  function countries({rescues, transfers}) {
    const selector = el('country-select');
    const associated = r => [r.rescue_country, r.transfer_from, r.return_country];
    sorted([...rescues.flatMap(associated), ...transfers.map(r => r.country_of_origin)])
      .forEach(value => selector.add(new Option(value, value)));
    const rescueCounts = grouped(rescues, 'rescue_country');
    const transferCounts = grouped(transfers, 'country_of_origin');
    const more = el('transfer-more');
    let limit = 4;
    function render() {
      const c = selector.value;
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
        const points = ['Rescue in ' + row.rescue_country];
        if (row.transfer_from) points.push('Transfer from ' + row.transfer_from);
        if (row.return_country) points.push('Return to ' + row.return_country);
        article.append(element('h4', row.subject), element('small', [row.species, row.event_date].filter(Boolean).join(' · ')),
          element('p', points.join(' · '), 'wd-strong'), element('p', row.context));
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
    const related = observations.find(r => r.observation_id === 'OBS112');
    const timing = el('care-timing');
    if (related) {
      timing.append(element('b', 'An example from a lemur case'),
        element('p', 'The lemur returned to her managed group after ' + related.value + ' ' + related.unit +
          ' of follow-up. A later examination appears separately in the care records.'),
        source(related.source_url, 'OBS112 · ' + related.source_locator));
    } else timing.hidden = true;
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
        if (row.record_id === 'CARE027') {
          article.append(element('strong', 'Secondary source · approximate stay', 'wd-badge'));
        }
        const value = [row.value, row.unit].filter(Boolean).join(' ');
        article.append(element('h4', label), element('p', value, 'wd-value'),
          element('p', row.context), cite(row));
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
    species.addEventListener('change', () => apply(true));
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
