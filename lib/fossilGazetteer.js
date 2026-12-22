/** Short labels and coordinates for fossil deposits. Ages come from TaxonWorks. */

export const FOSSIL_PREDICATES = [
  'fossil_deposit',
  'ics_stage',
  'age_ma_min',
  'age_ma_max',
  'age_ma_mid',
  'fossil_band',
  'placement_uncertain'
]

export const FOSSIL_GAZETTEER = {
  'Lebanese amber': {
    key: 'lebanese',
    short: 'Lebanon',
    place: 'Lebanon',
    lat: 33.9,
    lon: 35.7
  },
  Baissa: {
    key: 'baissa',
    short: 'Baissa',
    place: 'Transbaikalia, Russia',
    lat: 52.6,
    lon: 115.0
  },
  'Bon-Tsagan': {
    key: 'bontsagan',
    short: 'Bon-Tsagan',
    place: 'Mongolia',
    lat: 45.6,
    lon: 99.0
  },
  'Spanish amber': {
    key: 'spanish',
    short: 'Spain',
    place: 'Basque Country, Spain',
    lat: 42.7,
    lon: -2.7
  },
  'Kachin amber': {
    key: 'kachin',
    short: 'Myanmar',
    place: 'Myanmar',
    lat: 26.2,
    lon: 96.6
  },
  'Taimyr amber': {
    key: 'taimyr',
    short: 'Taimyr',
    place: 'Taimyr, Russia',
    lat: 71.5,
    lon: 104.0
  },
  'Canadian amber': {
    key: 'canadian',
    short: 'Canada',
    place: 'Alberta & Manitoba, Canada',
    lat: 49.8,
    lon: -111.6
  },
  'Baltic amber': {
    key: 'baltic',
    short: 'Baltic',
    place: 'Baltic region',
    lat: 54.9,
    lon: 20.4
  },
  'Cambay amber': {
    key: 'cambay',
    short: 'Cambay',
    place: 'Gujarat, India',
    lat: 21.5,
    lon: 73.0
  },
  'Dominican amber': {
    key: 'dominican',
    short: 'Dominican',
    place: 'Dominican Republic',
    lat: 19.5,
    lon: -70.7
  },
  'Ribesalbes amber': {
    key: 'ribesalbes',
    short: 'Ribesalbes',
    place: 'Castellón, Spain',
    lat: 40.02,
    lon: -0.15
  },
  'East African copal': {
    key: 'copal',
    short: 'Copal',
    place: 'Zanzibar, Tanzania',
    lat: -6.2,
    lon: 39.3
  }
}

export function gazetteerOf(deposit) {
  const named = FOSSIL_GAZETTEER[deposit]
  if (named) return { ...named }
  const key = String(deposit || 'unknown')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'unknown'
  return { key, short: deposit || 'Unknown', place: '', lat: null, lon: null }
}

export function attrsFromRows(rows) {
  const out = {}
  for (const row of rows || []) {
    const name = row.predicate_name
    if (FOSSIL_PREDICATES.includes(name)) out[name] = row.value
  }
  return out
}

export function depFromAttrs(attrs) {
  const mid = Number.parseFloat(attrs?.age_ma_mid)
  if (!Number.isFinite(mid)) return null
  const name = attrs.fossil_deposit || ''
  const min = Number.parseFloat(attrs.age_ma_min)
  const max = Number.parseFloat(attrs.age_ma_max)
  return {
    ...gazetteerOf(name),
    name: name || gazetteerOf(name).short,
    age: mid,
    min: Number.isFinite(min) ? min : mid,
    max: Number.isFinite(max) ? max : mid,
    epoch: attrs.ics_stage || ''
  }
}
