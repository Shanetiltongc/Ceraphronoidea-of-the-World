<template>
  <section
    class="cow-families"
    aria-label="The three families of Ceraphronoidea"
  >
    <h2 class="cow-families__title">Three families</h2>
    <div class="cow-families__grid">
      <component
        :is="card.to ? 'router-link' : 'div'"
        v-for="card in cards"
        :key="card.name"
        class="cow-families__card"
        :class="card.kind && `cow-families__card--${card.kind}`"
        :to="card.to || undefined"
      >
        <div
          class="cow-families__fill"
          aria-hidden="true"
        />
        <img
          v-if="card.src"
          class="cow-families__img"
          :src="resolveAssetUrl(card.src, base_url)"
          :alt="card.alt"
        />
        <div class="cow-families__body">
          <p class="cow-families__chips">
            <span
              v-for="chip in card.chips"
              :key="chip"
            >{{ chip }}</span>
          </p>
          <h3>{{ card.name }}</h3>
          <p class="cow-families__counts">
            <b>{{ card.species }}</b> species
            <b>{{ card.genera }}</b> genera
          </p>
        </div>
      </component>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { makeAPIRequest } from '@/utils'
import { resolveAssetUrl } from '@/utils/url'

const { base_url } = __APP_ENV__

const cards = ref([
  {
    name: 'Ceraphronidae',
    taxonNameId: 1541973,
    src: '/images/ceraphron-aguinaldoi-hero.jpg',
    alt: 'Ceraphron aguinaldoi',
    chips: ['Living'],
    species: '—',
    genera: '—',
    to: ''
  },
  {
    name: 'Megaspilidae',
    taxonNameId: 1550504,
    src: '/images/conostigmus-tubifer-point.jpg',
    alt: 'Conostigmus tubifer',
    chips: ['Living'],
    species: '—',
    genera: '—',
    to: ''
  },
  {
    name: 'Stigmaphronidae',
    taxonNameId: 1542779,
    src: '',
    alt: '',
    chips: ['Extinct', 'Cretaceous'],
    kind: 'extinct',
    species: '—',
    genera: '—',
    to: ''
  }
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

async function loadFamily(card) {
  const { data: otus } = await makeAPIRequest.get('/otus', {
    params: { taxon_name_id: card.taxonNameId, per: 1 }
  })
  const otuId = otus?.[0]?.id
  if (otuId) card.to = `/otus/${otuId}/overview`

  const [species, genera] = await Promise.all([
    countNames({
      'taxon_name_id[]': card.taxonNameId,
      descendants: true,
      nomenclature_group: 'Species',
      otus: true
    }),
    countNames({
      'taxon_name_id[]': card.taxonNameId,
      descendants: true,
      nomenclature_group: 'Genus',
      validity: true
    })
  ])
  if (species != null) card.species = formatCount(species)
  if (genera != null) card.genera = formatCount(genera)
}

onMounted(async () => {
  await Promise.allSettled(cards.value.map((card) => loadFamily(card)))
})
</script>
