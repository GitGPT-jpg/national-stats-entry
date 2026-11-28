// StatAtlas data: eight large economies, one comparable row each.
// Every figure below is from the World Bank, World Development Indicators
// (CC BY 4.0), reference year 2024 unless a note says otherwise.
// Indicators: SP.POP.TOTL (population), NY.GDP.MKTP.CD (GDP, current US$),
// NY.GDP.PCAP.CD (GDP per capita, current US$), NY.GDP.MKTP.KD.ZG (GDP growth),
// SL.UEM.TOTL.ZS (unemployment, modelled ILO estimate), FP.CPI.TOTL.ZG
// (inflation, consumer prices), SP.DYN.LE00.IN (life expectancy at birth).
// Figures were checked against the World Bank series on 2026-11-28.
// Populations are mid-year estimates; GDP per capita is the Bank's own
// published figure, not GDP divided by population.

export const VERIFIED_ON = '2026-11-28';
export const SOURCE_LINE =
  'World Bank, World Development Indicators (CC BY 4.0), 2024';

export const WORLD = {
  population: 8141808945,
  gdpBn: 111700,
  lifeExpectancy: 73.5,
};

export const COUNTRIES = [
  {
    code: 'USA',
    name: 'United States',
    region: 'North America',
    capital: 'Washington, D.C.',
    population: 340110988,
    gdpBn: 29298,
    gdpPerCapita: 86170,
    gdpGrowth: 2.8,
    unemployment: 4.0,
    inflation: 2.9,
    lifeExpectancy: 78.9,
    note: 'Largest economy in the world; about 26% of world GDP in 2024.',
  },
  {
    code: 'CHN',
    name: 'China',
    region: 'East Asia',
    capital: 'Beijing',
    population: 1408975000,
    gdpBn: 18730,
    gdpPerCapita: 13293,
    gdpGrowth: 5.0,
    unemployment: 4.6,
    inflation: 0.2,
    lifeExpectancy: 78.0,
    note: 'Second-largest economy; near-zero consumer-price inflation in 2024.',
  },
  {
    code: 'DEU',
    name: 'Germany',
    region: 'Europe',
    capital: 'Berlin',
    population: 83516593,
    gdpBn: 4686,
    gdpPerCapita: 56104,
    gdpGrowth: -0.5,
    unemployment: 3.4,
    inflation: 2.3,
    lifeExpectancy: 80.8,
    note: "Europe's largest economy; GDP shrank slightly in 2024.",
  },
  {
    code: 'JPN',
    name: 'Japan',
    region: 'East Asia',
    capital: 'Tokyo',
    population: 123975371,
    gdpBn: 4190,
    gdpPerCapita: 33797,
    gdpGrowth: -0.2,
    unemployment: 2.5,
    inflation: 2.7,
    lifeExpectancy: 84.0,
    note: 'Longest life expectancy of the eight: 84.0 years at birth.',
  },
  {
    code: 'IND',
    name: 'India',
    region: 'South Asia',
    capital: 'New Delhi',
    population: 1450935791,
    gdpBn: 3761,
    gdpPerCapita: 2592,
    gdpGrowth: 7.1,
    unemployment: 4.2,
    inflation: 5.0,
    lifeExpectancy: 72.2,
    note: 'Most populous country; fastest GDP growth of the eight in 2024.',
  },
  {
    code: 'BRA',
    name: 'Brazil',
    region: 'South America',
    capital: 'Brasilia',
    population: 211998573,
    gdpBn: 2186,
    gdpPerCapita: 10311,
    gdpGrowth: 3.4,
    unemployment: 6.8,
    inflation: 4.4,
    lifeExpectancy: 76.0,
    note: "South America's largest economy; unemployment fell to 6.8%.",
  },
  {
    code: 'IDN',
    name: 'Indonesia',
    region: 'Southeast Asia',
    capital: 'Jakarta',
    population: 283487931,
    gdpBn: 1396,
    gdpPerCapita: 4925,
    gdpGrowth: 5.0,
    unemployment: 3.2,
    inflation: 2.2,
    lifeExpectancy: 71.3,
    note: 'Fourth most populous country; 5.0% GDP growth in 2024.',
  },
  {
    code: 'CHL',
    name: 'Chile',
    region: 'South America',
    capital: 'Santiago',
    population: 19764771,
    gdpBn: 329,
    gdpPerCapita: 16659,
    gdpGrowth: 2.8,
    unemployment: 9.0,
    inflation: 4.3,
    lifeExpectancy: 81.4,
    note: 'Smallest of the eight by population; highest unemployment, 9.0%.',
  },
];

// The seven indicators visitors can rank and chart. `format` names the
// formatter in views.js; `higher` says whether a bigger number is better,
// which decides the arrow shown beside a rank.
export const INDICATORS = [
  { key: 'population', label: 'Population', unit: 'people', higher: null },
  { key: 'gdpBn', label: 'GDP', unit: 'US$ bn', higher: null },
  { key: 'gdpPerCapita', label: 'GDP per capita', unit: 'US$', higher: null },
  { key: 'gdpGrowth', label: 'GDP growth', unit: '% per year', higher: true },
  { key: 'unemployment', label: 'Unemployment', unit: '% of labour force', higher: false },
  { key: 'inflation', label: 'Inflation (CPI)', unit: '% per year', higher: false },
  { key: 'lifeExpectancy', label: 'Life expectancy', unit: 'years', higher: true },
];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) ?? null;
}

export function rankedBy(key) {
  return [...COUNTRIES].sort((a, b) => b[key] - a[key]);
}
