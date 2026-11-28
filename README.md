[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/GitGPT-jpg/national-stats-entry/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/GitGPT-jpg/national-stats-entry/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# StatAtlas — National Statistics, Compared

A national statistics site for the make.fun bounty
`best-national-statistics-site-20261126-0539`. It compares eight large
economies — the United States, China, Germany, Japan, India, Brazil,
Indonesia and Chile — on seven indicators: population, GDP, GDP per capita,
GDP growth, unemployment, inflation and life expectancy.

Every figure is from the World Bank, World Development Indicators (CC BY 4.0),
reference year 2024, checked 2026-11-28. Each indicator's World Bank series
code is listed on the About page.

## What it does

- **Overview** — world totals, a GDP bar chart, and all eight countries at a glance.
- **Rankings** — re-rank the eight by any indicator, with a chart and a live filter box.
- **Country pages** — every indicator for one country plus its rank among the eight.
- **Compare** — any two countries side by side, with a GDP chart.
- **About & sources** — every series code, the check date, and how to read the figures.

## How it runs

Plain static files under `app/` — no build step, no network request, works
offline in desktop Chrome and on a phone. Serve locally with:

```
node serve.ts
```

then open http://localhost:8080.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored make.fun
library:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```
