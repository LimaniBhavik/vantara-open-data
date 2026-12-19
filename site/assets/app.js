'use strict';

// Progressive enhancement: all evidence remains visible if JavaScript is disabled.
const controls = document.getElementById('table-controls');
const search = document.getElementById('search');
const type = document.getElementById('value-type');
const reset = document.getElementById('reset');
const count = document.getElementById('result-count');
const empty = document.getElementById('empty-state');
const rows = Array.from(document.querySelectorAll('#observation-rows tr'));

function updateFilters() {
  const words = search.value.toLowerCase().match(/[a-z0-9]+/g) || [];
  let visible = 0;
  for (const row of rows) {
    const terms = row.textContent.toLowerCase().match(/[a-z0-9]+/g) || [];
    const matchesText = words.every(word => terms.some(term => term.startsWith(word)));
    const matchesType = type.value === 'all' || row.dataset.valueType === type.value;
    row.hidden = !(matchesText && matchesType);
    if (!row.hidden) visible += 1;
  }
  count.textContent = visible === rows.length
    ? `Showing all ${rows.length} observations`
    : `Showing ${visible} of ${rows.length} observations`;
  empty.hidden = visible !== 0;
}

if (controls && search && type && reset && count && empty) {
  controls.hidden = false;
  search.addEventListener('input', updateFilters);
  type.addEventListener('change', updateFilters);
  reset.addEventListener('click', () => {
    search.value = '';
    type.value = 'all';
    updateFilters();
    search.focus();
  });
  updateFilters();
}
