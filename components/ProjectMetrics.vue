<template>
  <section
    class="cow-metrics"
    aria-label="Database counts from this TaxonWorks project"
  >
    <div class="cow-metrics__row">
      <div
        v-for="item in items"
        :key="item.key"
        class="cow-metrics__item"
      >
        <span
          class="cow-metrics__icon"
          aria-hidden="true"
          v-html="item.icon"
        />
        <p class="cow-metrics__value">{{ item.value }}</p>
        <p class="cow-metrics__label">{{ item.label }}</p>
        <p class="cow-metrics__note">{{ item.note }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { makeAPIRequest } from '@/utils'

const I = {
  wasp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 7.2C8.4 5 7 3.6 5.6 3M14 7.2C15.6 5 17 3.6 18.4 3"/><circle cx="12" cy="8.6" r="2"/><ellipse cx="12" cy="13.2" rx="2.1" ry="1.8"/><ellipse cx="12" cy="18.2" rx="2.3" ry="2.6"/><path d="M14.2 12.2c3.4-.6 5.6-3.2 5.2-5.4M9.8 12.2C6.4 11.6 4.2 9 4.6 6.8M10 14.6 7.2 17M14 14.6 16.8 17M10.2 16.4 8 20.4M13.8 16.4 16 20.4"/></svg>',
  names: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 4h7l3 3v13H7z"/><path d="M14 4v3h3M9 12h6M9 16h4"/></svg>',
  tree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4v16M12 8h6v4M12 14H6v4"/></svg>',
  fossil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="12" cy="12" rx="8" ry="6"/><path d="M9 12c1.2-1.6 4.8-1.6 6 0M8 15c2-1 6-1 8 0"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5h10a3 3 0 0 1 3 3v11H8a3 3 0 0 0-3 3z"/><path d="M5 5v14"/></svg>',
  cite: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 7h8M8 12h8M8 17h5"/><path d="M5 5h14v14H5z"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="6" width="16" height="12" rx="1.5"/><circle cx="9" cy="11" r="1.4"/><path d="m8 18 4-4 3 3 2-2 3 3"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10z"/><circle cx="12" cy="11" r="1.8"/></svg>'
}

const items = ref([
  { key: 'valid-species', label: 'Valid species', note: 'in 2 families', value: '—', icon: I.wasp },
  { key: 'described-names', label: 'Described names', note: 'species-group names', value: '—', icon: I.names },
  { key: 'genera', label: 'Genera', note: 'living and fossil', value: '—', icon: I.tree },
  { key: 'fossil-species', label: 'Fossil species', note: 'fossil names historically placed here', value: '—', icon: I.fossil },
  { key: 'references', label: 'References', note: 'sources in the project', value: '—', icon: I.book },
  { key: 'citations', label: 'Citations', note: 'uses of those sources', value: '—', icon: I.cite },
  { key: 'images', label: 'Images', note: 'slides and habitus', value: '—', icon: I.image },
  { key: 'specimens', label: 'Collection objects', note: 'in the project', value: '—', icon: I.pin }
])

function formatCount(value) {
  const n = Number(value)
  return Number.isFinite(n) ? n.toLocaleString() : '—'
}

function headerTotal(response) {
  const raw =
    response.headers['pagination-total'] ||
    response.headers['Pagination-Total']
  return raw == null ? null : Number(raw)
}

async function countNames(params) {
  const response = await makeAPIRequest.get('/taxon_names', {
    params: { per: 1, ...params }
  })
  return headerTotal(response)
}

const SUPERFAMILY = 1541972
const STIGMA_TN = 1542779

async function countFossilSpecies() {
  const params = { per: 500 }
  const [fos, stigma] = await Promise.all([
    makeAPIRequest.get('/taxon_names', {
      params: {
        ...params,
        'taxon_name_id[]': SUPERFAMILY,
        descendants: true,
        'taxon_name_classification[]':
          'TaxonNameClassification::Iczn::Fossil'
      }
    }),
    makeAPIRequest.get('/taxon_names', {
      params: {
        ...params,
        'taxon_name_id[]': STIGMA_TN,
        descendants: true
      }
    })
  ])
  const ids = new Set()
  ;[...(fos.data || []), ...(stigma.data || [])]
    .filter((t) => String(t.rank_string || '').endsWith('Species'))
    .forEach((t) => ids.add(t.id))
  return ids.size
}

function setValue(key, value) {
  const row = items.value.find((item) => item.key === key)
  if (row) row.value = formatCount(value)
}

onMounted(async () => {
  const names = Promise.allSettled([
    countNames({ nomenclature_group: 'Species', otus: true }),
    countNames({ nomenclature_group: 'Species' }),
    countNames({ nomenclature_group: 'Genus' }),
    countFossilSpecies()
  ])

  const stats = makeAPIRequest.get('/stats').catch(() => null)

  const [nameResults, statsResponse] = await Promise.all([names, stats])

  const [validSpecies, described, genera, fossils] = nameResults.map(
    (result) => (result.status === 'fulfilled' ? result.value : null)
  )

  if (validSpecies != null) setValue('valid-species', validSpecies)
  if (described != null) setValue('described-names', described)
  if (genera != null) setValue('genera', genera)
  if (fossils != null) setValue('fossil-species', fossils)

  const data = statsResponse?.data?.data
  if (!data) return

  setValue('references', data['Project sources'])
  setValue('citations', data.Citations)
  setValue('images', data.Images)
  setValue(
    'specimens',
    data['Collection objects'] ?? data['Dwc occurrences']
  )
})
</script>
