// StatAtlas router: hash routes, no framework, no network.
// Routes: #/ (overview), #/rankings[/<indicator>], #/country/<code>,
// #/compare[?a=<code>&b=<code>], #/about. Every link on the site is one of
// these, and every control re-renders through this file.

import { renderAbout, renderCompare, renderCountry, renderOverview, renderRankings } from './views.js';

const view = document.getElementById('view');

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [path, queryString] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  return { parts, params: new URLSearchParams(queryString ?? '') };
}

function render() {
  const { parts, params } = parseHash();
  let html;
  if (parts.length === 0) {
    html = renderOverview();
  } else if (parts[0] === 'rankings') {
    html = renderRankings(parts[1] ?? 'gdpBn', '');
  } else if (parts[0] === 'country' && parts[1]) {
    html = renderCountry(parts[1].toUpperCase());
  } else if (parts[0] === 'compare') {
    html = renderCompare(params.get('a') ?? 'USA', params.get('b') ?? 'CHN');
  } else if (parts[0] === 'about') {
    html = renderAbout();
  } else {
    html = `<h1>Page not found</h1><p>That route is not part of this atlas. `
      + `<a href="#/">Back to the overview</a>.</p>`;
  }
  view.innerHTML = html;
  document.querySelectorAll('nav.main a').forEach((a) => {
    const section = parts[0] ?? '';
    a.classList.toggle('active', (section === '' && a.dataset.route === 'home')
      || a.dataset.route === section);
  });
  wireControls(parts, params);
  window.scrollTo(0, 0);
}

// Controls that only exist on some pages: the rankings filter box and the
// two compare pickers. They re-render through the hash so the address bar
// always describes what is on screen.
function wireControls(parts, params) {
  const filter = document.getElementById('rank-filter');
  if (filter) {
    filter.addEventListener('input', () => {
      const indicator = parts[1] ?? 'gdpBn';
      view.innerHTML = renderRankings(indicator, filter.value);
      const again = document.getElementById('rank-filter');
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
      wireControls(parts, params);
    });
  }
  const form = document.getElementById('compare-form');
  if (form) {
    const pickA = document.getElementById('pick-a');
    const pickB = document.getElementById('pick-b');
    const go = () => {
      window.location.hash = `#/compare?a=${pickA.value}&b=${pickB.value}`;
    };
    pickA.addEventListener('change', go);
    pickB.addEventListener('change', go);
  }
}

window.addEventListener('hashchange', render);
render();
