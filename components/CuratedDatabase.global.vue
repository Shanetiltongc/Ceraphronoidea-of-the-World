<template>
  <section
    class="cow-pipe"
    aria-label="How the catalogue is built"
  >
    <h2>A curated database, not a static website</h2>
    <ol class="cow-pipe__steps">
      <li>
        <span class="cow-pipe__n">1</span>
        <div>
          <h3>Literature &amp; specimens</h3>
          <p>Original descriptions, catalogues, host records, type specimens and photographs.</p>
        </div>
      </li>
      <li>
        <span class="cow-pipe__n">2</span>
        <div>
          <h3>TaxonWorks</h3>
          <p>Everything is entered and curated in a TaxonWorks project, with a source for every fact.</p>
        </div>
      </li>
      <li>
        <span class="cow-pipe__n">3</span>
        <div>
          <h3>Open API</h3>
          <p>The TaxonWorks API serves the data as JSON and Darwin Core, to anyone.</p>
        </div>
      </li>
      <li>
        <span class="cow-pipe__n">4</span>
        <div>
          <h3>This website</h3>
          <p>Pages are built live from the API, so a correction in the database shows here at once.</p>
        </div>
      </li>
    </ol>
    <ul class="cow-pipe__chips">
      <li
        v-for="chip in chips"
        :key="chip.label"
      >
        {{ chip.label }}
        <b v-if="chip.value">{{ chip.value }}</b>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { makeAPIRequest } from '@/utils'

const chips = ref([
  { key: 'names', label: 'Names', value: '' },
  { key: 'images', label: 'Images', value: '' },
  { key: 'hosts', label: 'Host records', value: '' },
  { key: 'specimens', label: 'Specimen records', value: '' },
  { key: 'references', label: 'References', value: '' },
  { key: 'keys', label: 'Keys', value: '' },
  { key: 'fossils', label: 'Fossils', value: '' },
  { key: 'distribution', label: 'Distribution', value: '' }
])

function formatCount(value) {
  const n = Number(value)
  return Number.isFinite(n) ? n.toLocaleString() : ''
}

function headerTotal(response) {
  const raw =
    response.headers['pagination-total'] ||
    response.headers['Pagination-Total']
  return raw == null ? null : Number(raw)
}

function setChip(key, value) {
  const chip = chips.value.find((item) => item.key === key)
  if (chip) chip.value = formatCount(value)
}

onMounted(async () => {
  const names = makeAPIRequest
    .get('/taxon_names', { params: { per: 1 } })
    .then(headerTotal)
    .catch(() => null)
  const stats = makeAPIRequest.get('/stats').catch(() => null)
  const [nameCount, statsResponse] = await Promise.all([names, stats])
  if (nameCount != null) setChip('names', nameCount)
  const data = statsResponse?.data?.data
  if (!data) return
  setChip('images', data.Images)
  setChip(
    'hosts',
    data['Biological associations'] ?? data['Biological association']
  )
  setChip(
    'specimens',
    data['Collection objects'] ?? data['Dwc occurrences']
  )
  setChip('references', data['Project sources'])
})
</script>