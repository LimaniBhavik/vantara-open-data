'use strict';

const byId = id => document.getElementById(id);
const rows = Array.from(document.querySelectorAll('#observation-rows tr'));
const search = byId('search');
const animal = byId('animal');
const type = byId('value-type');
const pageSize = 6;
let page = 0;

function filterRows() {
  const words = search.value.toLowerCase().match(/[a-z0-9]+/g) || [];
  const matches = rows.filter(row => {
    const terms = (row.dataset.animal + ' ' + row.textContent).toLowerCase().match(/[a-z0-9]+/g) || [];
    return words.every(word => terms.some(term => term.startsWith(word))) &&
      (type.value === 'all' || row.dataset.valueType === type.value) &&
      (animal.value === 'all' || row.dataset.animal === animal.value);
  });
  const start = page * pageSize;
  const showing = matches.slice(start, start + pageSize);
  rows.forEach(row => { row.hidden = !showing.includes(row); });
  byId('result-count').textContent = matches.length
    ? 'Showing ' + (start + 1) + '–' + (start + showing.length) + ' of ' + matches.length +
      (matches.length === 1 ? ' observation' : ' observations')
    : 'No matches';
  byId('empty-state').hidden = matches.length !== 0;
  byId('paging').hidden = matches.length <= pageSize;
  byId('previous').disabled = page === 0;
  byId('next').disabled = start + pageSize >= matches.length;
  byId('page-label').textContent = 'Page ' + (page + 1) + ' of ' + Math.ceil(matches.length / pageSize);
}

function clearFilters() {
  search.value = '';
  type.value = animal.value = 'all';
  page = 0;
}

function showLinkedRow() {
  const index = rows.findIndex(row => '#' + row.id === location.hash);
  if (index < 0) return;
  clearFilters();
  page = Math.floor(index / pageSize);
  filterRows();
  rows[index].scrollIntoView({block: 'center'});
}

byId('table-controls').hidden = false;
for (const input of [search, type, animal]) {
  input.addEventListener(input === search ? 'input' : 'change', () => {
    page = 0;
    filterRows();
  });
}
byId('reset').addEventListener('click', () => {
  clearFilters();
  filterRows();
  search.focus();
});
for (const [id, direction] of [['previous', -1], ['next', 1]]) {
  byId(id).addEventListener('click', () => {
    page += direction;
    filterRows();
    byId('table-controls').scrollIntoView({block: 'start'});
  });
}
filterRows();
showLinkedRow();
window.addEventListener('hashchange', showLinkedRow);
for (const link of document.querySelectorAll('a[href^="#OBS"]')) {
  link.addEventListener('click', () => { if (link.hash === location.hash) showLinkedRow(); });
}

// The daily snapshot can populate this section only. It cannot replace a reviewed row.
const endpoint = 'https://raw.githubusercontent.com/LimaniBhavik/vantara-open-data/main/monitor/latest.json';
const sourceOrder = ['vantara', 'resources', 'gzrrc', 'youtube', 'literature'];
const stamp = byId('snapshot');
const feed = byId('feed');
const fmt = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});
const date = iso => fmt.format(new Date(iso));
let current = JSON.parse(stamp.dataset.feed);
let expanded = false;

function linkFor(id, kind) {
  if (kind === 'youtube' && /^[\w-]{11}$/.test(id)) return 'https://www.youtube.com/watch?v=' + id;
  if (kind === 'literature' && /^10\.\d{4,9}\/[a-z0-9._()/:-]{1,130}$/i.test(id)) return 'https://doi.org/' + id;
  if (kind === 'resources' && /^https:\/\/cms\.vantara\.in\/uploads\/[\w-]{3,200}\.pdf$/.test(id)) return id;
  return null;
}

// Short topic labels for reviewed links in the original discovery snapshot.
const topics = new Map([
  ['jj6GD1jhbzQ','Cheetah eye care'], ['FUsogqSOlRw','Bird rescue and habitat loss'],
  ['YLllN66P0Gg','Leopards in Junnar'], ['w8PWsRGPeXQ','EARAZA gathering in Jamnagar'],
  ['Sx3-PYpYi9g','Common eland care'], ['Cxsp26EjFf0','Animal facts'],
  ['anfLHyWDoqE','Jaguars'], ['6-YUipfNb5c','A morning at Vantara'],
  ['aoeORD6UH8M','Snake shedding'], ['usysKLiGvTk','Crocodilian evolution'],
  ['E5i0o5Yj_po','Swamp deer'], ['kKF5QeHZzng','Sunbirds'],
  ['10.3389/fvets.2026.1947331','Ring-tailed lemur case'],
  ['10.3389/fvets.2026.1976942','African lion cub case'],
  ['10.3389/fvets.2026.1914647','Tiger health assessments'],
  ['10.3389/fvets.2026.1885581','Hamadryas baboon case'],
  ['10.3389/fvets.2026.1747860','Second tiger study']
]);

function displayItems() {
  const kind = feed.value;
  const entries = current.sources[kind].items.slice();
  if (kind === 'resources') entries.sort((a, b) => b.first_seen.localeCompare(a.first_seen));
  const panel = byId('feed-results');
  panel.replaceChildren();
  byId('feed-note').textContent = entries.length +
    (kind === 'resources' ? ' documents · first seen by this project' :
     kind === 'youtube' ? ' videos · upload dates' : ' unique DOIs · indexed publication dates');
  for (const item of entries.slice(0, expanded ? entries.length : 4)) {
    const url = linkFor(item.id, kind);
    if (!url) continue;
    const title = document.createElement('a');
    title.href = url;
    let label = item.id;
    if (kind === 'resources') {
      label = item.id.split('/').pop().replace(/_[a-f0-9]{10}\.pdf$/i,'').replaceAll('_', ' ');
    }
    if (kind === 'youtube') label = 'YouTube · ' + item.id;
    label = topics.get(item.id) || label;
    title.title = item.id;
    const key = document.createElement('span');
    key.textContent = label + ' ↗';
    const time = document.createElement('time');
    time.dateTime = item.published || item.first_seen;
    time.textContent = date(time.dateTime);
    title.append(key, time);
    panel.append(title);
  }
  byId('show-links').hidden = entries.length <= 4;
  byId('show-links').textContent = expanded ? 'Show fewer' : 'Show all ' + entries.length + ' links';
}

function showSnapshot(fallback) {
  const stale = Date.now() - Date.parse(current.checked_at) > 48 * 3600000;
  stamp.textContent = (fallback ? 'Saved snapshot' : 'Last source check') + ' · ' +
    date(current.checked_at) + ' · ' + current.checked_at.slice(11,16) + ' UTC' +
    (stale ? ' · Over 48 hours old' : '');
  document.querySelectorAll('#checks li').forEach((li, i) => {
    const source = current.sources[sourceOrder[i]];
    let label = li.querySelector('span') || document.createElement('span');
    label.textContent = source.state === 'ok'
      ? (source.last_change ? 'Changed ' + date(source.last_change) : 'Checked')
      : (source.last_success ? 'Saved ' + date(source.last_success) : 'Unavailable');
    label.className = source.state;
    li.append(label);
  });
  byId('feed-tools').hidden = false;
  displayItems();
}

function valid(data) {
  const validDate = s => typeof s === 'string' && Number.isFinite(Date.parse(s));
  return data.schema === 1 && validDate(data.checked_at) &&
    Date.parse(data.checked_at) <= Date.now() + 86400000 &&
    sourceOrder.every(k => {
      const src = data.sources[k];
      return ['ok', 'unavailable'].includes(src.state) &&
        (!src.last_success || validDate(src.last_success)) && (!src.last_change || validDate(src.last_change)) &&
        Array.isArray(src.items) && src.items.length <= 30 && src.items.every(row =>
          typeof row.id === 'string' && linkFor(row.id, k) && validDate(row.first_seen) &&
          (k === 'resources' ? row.published === null : validDate(row.published)));
    });
}

async function refresh() {
  try {
    const response = await fetch(endpoint, {credentials: 'omit', referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(10000)});
    if (!response.ok) return;
    const text = await response.text();
    if (text.length > 65536) return;
    const data = JSON.parse(text);
    if (!valid(data) || data.checked_at < current.checked_at) return;
    current = data;
    showSnapshot(false);
    try { localStorage.setItem('vantara-feed-v1', text); } catch { /* Storage may be disabled. */ }
  } catch { /* Keep the last good snapshot and its original timestamp. */ }
}

feed.addEventListener('change', () => { expanded = false; displayItems(); });
byId('show-links').addEventListener('click', () => { expanded = !expanded; displayItems(); });
try {
  const saved = JSON.parse(localStorage.getItem('vantara-feed-v1'));
  if (saved && valid(saved) && saved.checked_at > current.checked_at) current = saved;
} catch { /* Default to the copy embedded in the site. */ }
showSnapshot(true);
if (location.protocol === 'https:') {
  refresh();
  setInterval(() => { if (!document.hidden) refresh(); }, 3600000);
}
