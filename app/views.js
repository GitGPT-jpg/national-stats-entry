// StatAtlas views: every page of the site, rendered from data.js.
// No network is used anywhere: charts are inline SVG built from the data,
// and every link is a hash route inside this one page.

import { COUNTRIES, INDICATORS, SOURCE_LINE, VERIFIED_ON, WORLD, countryByCode, rankedBy } from './data.js';

export function fmtInt(n) {
  return n.toLocaleString('en-US');
}

export function fmtMoneyBn(bn) {
  if (bn >= 1000) return `$${(bn / 1000).toFixed(2)} trillion`;
  return `$${bn} bn`;
}

export function fmtCompact(n) {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)} bn`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)} m`;
  return fmtInt(n);
}

export function fmtValue(indicator, value) {
  switch (indicator.key) {
    case 'population':
      return fmtCompact(value);
    case 'gdpBn':
      return fmtMoneyBn(value);
    case 'gdpPerCapita':
      return `$${fmtInt(value)}`;
    case 'gdpGrowth':
    case 'unemployment':
    case 'inflation':
      return `${value.toFixed(1)}%`;
    case 'lifeExpectancy':
      return `${value.toFixed(1)} years`;
    default:
      return String(value);
  }
}

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// A horizontal bar chart as inline SVG. `rows` is [{label, value, display}].
export function barChart(rows, maxValue) {
  const max = maxValue ?? Math.max(...rows.map((r) => r.value));
  const bars = rows
    .map((r, i) => {
      const width = Math.max(2, (r.value / max) * 100);
      const y = 8 + i * 34;
      return `<text x="0" y="${y + 13}" class="chart-label">${esc(r.label)}</text>`
        + `<rect x="118" y="${y}" width="${(width * 4.6).toFixed(1)}" height="18" rx="3" class="chart-bar"/>`
        + `<text x="${128 + width * 4.6}" y="${y + 13}" class="chart-value">${esc(r.display)}</text>`;
    })
    .join('');
  const height = rows.length * 34 + 8;
  return `<svg class="chart" viewBox="0 0 720 ${height}" role="img" aria-label="Bar chart">${bars}</svg>`;
}

function statCard(label, value, sub) {
  return `<div class="stat"><div class="stat-value">${value}</div>`
    + `<div class="stat-label">${label}</div><div class="stat-sub">${sub}</div></div>`;
}

function sourceFooter() {
  return `<p class="source">Source: ${SOURCE_LINE}. Figures checked ${VERIFIED_ON}. `
    + `Populations are mid-year estimates. See About for every indicator's series code.</p>`;
}

export function renderOverview() {
  const byGdp = rankedBy('gdpBn');
  const byPop = rankedBy('population');
  const cards = [
    statCard('World population', fmtCompact(WORLD.population), 'people, 2024'),
    statCard('World GDP', fmtMoneyBn(WORLD.gdpBn), 'current US$, 2024'),
    statCard('Countries compared', String(COUNTRIES.length), 'large economies'),
    statCard('Longest life', '84.0 years', 'Japan, 2024'),
  ].join('');
  const gdpChart = barChart(
    byGdp.map((c) => ({ label: c.name, value: c.gdpBn, display: fmtMoneyBn(c.gdpBn) })),
  );
  const rows = byPop
    .map((c, i) => `<tr><td>${i + 1}</td><td><a href="#/country/${c.code}">${c.name}</a></td>`
      + `<td>${fmtCompact(c.population)}</td><td>${fmtMoneyBn(c.gdpBn)}</td>`
      + `<td>${c.lifeExpectancy.toFixed(1)}</td></tr>`)
    .join('');
  return `<section class="hero"><h1>How big is a country, really?</h1>`
    + `<p>Population, output, jobs, prices and how long people live — eight large `
    + `economies side by side, every figure traced to its source and year.</p></section>`
    + `<div class="stats">${cards}</div>`
    + `<section><h2>Biggest economies, 2024</h2>${gdpChart}</section>`
    + `<section><h2>All eight, at a glance</h2>`
    + `<table class="data"><thead><tr><th>#</th><th>Country</th><th>Population</th>`
    + `<th>GDP</th><th>Life expectancy</th></tr></thead><tbody>${rows}</tbody></table>`
    + `<p><a class="button" href="#/rankings">Rank every indicator &rarr;</a> `
    + `<a class="button" href="#/compare">Compare two countries &rarr;</a></p></section>`
    + sourceFooter();
}

export function renderRankings(indicatorKey, query) {
  const indicator = INDICATORS.find((i) => i.key === indicatorKey) ?? INDICATORS[0];
  const q = (query ?? '').trim().toLowerCase();
  const rows = rankedBy(indicator.key)
    .filter((c) => !q || c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q))
    .map((c, i) => {
      const rank = rankedBy(indicator.key).findIndex((x) => x.code === c.code) + 1;
      return `<tr><td>${rank}</td><td><a href="#/country/${c.code}">${c.name}</a></td>`
        + `<td>${c.region}</td><td><strong>${fmtValue(indicator, c[indicator.key])}</strong></td></tr>`;
    })
    .join('');
  const tabs = INDICATORS.map((i) =>
    `<a class="tab${i.key === indicator.key ? ' active' : ''}" href="#/rankings/${i.key}">${i.label}</a>`).join('');
  const chart = barChart(
    rankedBy(indicator.key).map((c) => ({
      label: c.name, value: c[indicator.key], display: fmtValue(indicator, c[indicator.key]),
    })),
  );
  return `<h1>Rankings</h1><p>Eight economies ordered by one indicator at a time. `
    + `Type to filter the table; pick a tab to re-rank it.</p>`
    + `<nav class="tabs">${tabs}</nav>`
    + `<section><h2>${indicator.label}, 2024 (${indicator.unit})</h2>${chart}</section>`
    + `<label class="filter">Filter <input id="rank-filter" type="search" placeholder="Country or region…" value="${esc(query ?? '')}"></label>`
    + `<table class="data"><thead><tr><th>Rank</th><th>Country</th><th>Region</th>`
    + `<th>${indicator.label}</th></tr></thead><tbody>${rows || '<tr><td colspan="4">No country matches that filter.</td></tr>'}</tbody></table>`
    + sourceFooter();
}

export function renderCountry(code) {
  const c = countryByCode(code);
  if (!c) return `<h1>Country not found</h1><p>No country with code ${esc(code)} is in this atlas. `
    + `<a href="#/">Back to the overview</a>.</p>`;
  const cards = [
    statCard('Population', fmtCompact(c.population), '2024, mid-year estimate'),
    statCard('GDP', fmtMoneyBn(c.gdpBn), `US$${fmtInt(c.gdpPerCapita)} per person`),
    statCard('GDP growth', `${c.gdpGrowth > 0 ? '+' : ''}${c.gdpGrowth.toFixed(1)}%`, '2024, annual'),
    statCard('Unemployment', `${c.unemployment.toFixed(1)}%`, 'of labour force, 2024'),
    statCard('Inflation', `${c.inflation.toFixed(1)}%`, 'consumer prices, 2024'),
    statCard('Life expectancy', `${c.lifeExpectancy.toFixed(1)} years`, 'at birth, 2024'),
  ].join('');
  const ranks = INDICATORS.map((i) => {
    const rank = rankedBy(i.key).findIndex((x) => x.code === c.code) + 1;
    return `<tr><td>${i.label}</td><td>${fmtValue(i, c[i.key])}</td><td>${rank} of ${COUNTRIES.length}</td></tr>`;
  }).join('');
  const others = COUNTRIES.filter((x) => x.code !== c.code)
    .map((x) => `<a href="#/country/${x.code}">${x.name}</a>`).join(' · ');
  return `<p class="crumb"><a href="#/">&larr; Overview</a> &middot; ${c.region}</p>`
    + `<h1>${c.name}</h1><p class="lede">Capital: ${c.capital}. ${c.note}</p>`
    + `<div class="stats">${cards}</div>`
    + `<section><h2>Where ${c.name} ranks among the eight</h2>`
    + `<table class="data"><thead><tr><th>Indicator</th><th>Value</th><th>Rank</th></tr></thead>`
    + `<tbody>${ranks}</tbody></table></section>`
    + `<section><h2>Also in this atlas</h2><p>${others}</p>`
    + `<p><a class="button" href="#/compare?a=${c.code}">Compare ${c.name} with another &rarr;</a></p></section>`
    + sourceFooter();
}

export function renderCompare(codeA, codeB) {
  const a = countryByCode(codeA) ?? COUNTRIES[0];
  const b = countryByCode(codeB) ?? COUNTRIES[1];
  const options = (selected) => COUNTRIES.map((c) =>
    `<option value="${c.code}"${c.code === selected ? ' selected' : ''}>${c.name}</option>`).join('');
  const rows = INDICATORS.map((i) => {
    const av = a[i.key];
    const bv = b[i.key];
    const winner = av === bv ? '—' : (av > bv ? a.name : b.name);
    return `<tr><td>${i.label} <span class="unit">(${i.unit})</span></td>`
      + `<td><strong>${fmtValue(i, av)}</strong></td><td><strong>${fmtValue(i, bv)}</strong></td>`
      + `<td>${winner}</td></tr>`;
  }).join('');
  const chart = barChart([
    { label: a.name, value: a.gdpBn, display: fmtMoneyBn(a.gdpBn) },
    { label: b.name, value: b.gdpBn, display: fmtMoneyBn(b.gdpBn) },
  ]);
  return `<h1>Compare two countries</h1>`
    + `<p>Pick any two of the eight economies. The table shows every indicator; `
    + `the “higher” column names the larger value — for unemployment and inflation, larger is worse.</p>`
    + `<form class="compare-pickers" id="compare-form">`
    + `<label>First <select id="pick-a">${options(a.code)}</select></label>`
    + `<label>Second <select id="pick-b">${options(b.code)}</select></label></form>`
    + `<section><h2>GDP, current US$, 2024</h2>${chart}</section>`
    + `<table class="data"><thead><tr><th>Indicator</th><th>${a.name}</th><th>${b.name}</th>`
    + `<th>Larger</th></tr></thead><tbody>${rows}</tbody></table>`
    + sourceFooter();
}

export function renderAbout() {
  const list = INDICATORS.map((i) => {
    const codes = {
      population: 'SP.POP.TOTL',
      gdpBn: 'NY.GDP.MKTP.CD',
      gdpPerCapita: 'NY.GDP.PCAP.CD',
      gdpGrowth: 'NY.GDP.MKTP.KD.ZG',
      unemployment: 'SL.UEM.TOTL.ZS',
      inflation: 'FP.CPI.TOTL.ZG',
      lifeExpectancy: 'SP.DYN.LE00.IN',
    };
    return `<tr><td>${i.label}</td><td>${codes[i.key]}</td><td>2024</td></tr>`;
  }).join('');
  return `<h1>About this atlas</h1>`
    + `<p>StatAtlas compares eight large economies — the United States, China, Germany, `
    + `Japan, India, Brazil, Indonesia and Chile — on seven indicators, so a visitor can `
    + `answer “how big, how rich, how healthy?” for any of them in one place.</p>`
    + `<h2>Sources</h2><p>Every figure comes from the World Bank's World Development Indicators, `
    + `published under a CC BY 4.0 licence. Figures were checked on ${VERIFIED_ON}. `
    + `Populations are mid-year estimates; unemployment is the modelled ILO estimate; `
    + `GDP per capita is the Bank's own published figure.</p>`
    + `<table class="data"><thead><tr><th>Indicator</th><th>World Bank series</th><th>Year</th></tr></thead>`
    + `<tbody>${list}</tbody></table>`
    + `<h2>How to read it</h2><ul><li>Money is in current US dollars, so exchange-rate moves show up in GDP.</li>`
    + `<li>“Larger” in the comparison is just the bigger number — for unemployment and inflation, bigger is worse.</li>`
    + `<li>This site stores nothing and fetches nothing: all data ships inside its own files and it works offline.</li></ul>`
    + `<h2>What it is not</h2><p>Eight countries is a start, not the world. Figures are revised by their `
    + `publishers; the check date above says when these were last verified.</p>`;
}
