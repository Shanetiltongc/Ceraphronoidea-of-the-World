<template>
  <div
    v-if="taxon || citation || credit || family"
    :class="['cow-cite', cornerClass]"
  >
    <p
      v-if="taxon || citation"
      class="cow-cite__name"
    >
      <i v-if="taxon">{{ taxon }}</i><span
        v-if="citation"
        class="cow-cite__authority"
      >{{ citation }}</span>
    </p>
    <p
      v-if="creditLine"
      class="cow-cite__credit"
    >
      <template v-if="family">{{ family }} · </template>{{ creditLine }}
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const CORNERS = ['top-left', 'top-right', 'bottom-left', 'bottom-right']

const props = defineProps({
  taxon: { type: String, default: '' },
  citation: { type: String, default: '' },
  credit: { type: String, default: 'Photo by: István Mikó' },
  family: { type: String, default: '' },
  corner: { type: String, default: 'bottom-left' }
})

const cornerClass = computed(() => {
  const corner = CORNERS.includes(props.corner) ? props.corner : 'bottom-left'
  return `cow-cite--${corner}`
})

const creditLine = computed(() => {
  const raw = String(props.credit || '').trim()
  if (!raw) return ''
  return raw
    .replace(/^Photo by:\s*/i, 'Photo ')
    .replace(/^Photo by\s+/i, 'Photo ')
})
</script>
