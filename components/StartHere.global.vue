<template>
  <section
    class="cow-start"
    aria-label="Use the site"
  >
    <p class="cow-kicker">Use the site</p>
    <h2>Start here</h2>
    <div class="cow-start__grid">
      <router-link
        v-for="card in cards"
        :key="card.to"
        class="cow-start__card"
        :to="card.to"
      >
        <span
          class="cow-start__icon"
          aria-hidden="true"
          v-html="card.icon"
        />
        <h3>{{ card.title }}</h3>
        <p>{{ card.help }}</p>
        <span class="cow-start__go">{{ card.link }} →</span>
      </router-link>
    </div>
  </section>
</template>

<script setup>
const I = {
  keys: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="5" width="6" height="6" rx="1.2"/><rect x="13" y="13" width="6" height="6" rx="1.2"/><path d="M8 11v2a3 3 0 0 0 3 3h2"/></svg>',
  hosts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7.5" cy="8" r="2.2"/><circle cx="16.5" cy="8" r="2.2"/><path d="M5 18c.8-3 2.4-4.5 4.5-4.5S13.2 15 14 18M12.5 18c.6-2.4 1.8-3.6 3.5-3.6 1.8 0 3.1 1.2 3.7 3.6"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 5h10a3 3 0 0 1 3 3v11H9a3 3 0 0 0-3 3z"/><path d="M6 5v14"/></svg>',
  atlas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10z"/><circle cx="12" cy="11" r="1.8"/></svg>',
  types: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="4" width="14" height="16" rx="1.5"/><path d="M8 9h8M8 13h6"/></svg>',
  specimens: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="5.5"/><path d="m15.5 15.5 4 4"/></svg>'
}

const cards = [
  {
    title: 'Identify a specimen',
    help: 'Illustrated keys to genera and species: one couplet at a time.',
    link: 'Open the keys',
    to: '/keys',
    icon: I.keys
  },
  {
    title: 'Hosts & interactions',
    help: 'Who attacks whom: every host record, by genus and host order.',
    link: 'Explore hosts',
    to: '/interactions',
    icon: I.hosts
  },
  {
    title: 'Literature',
    help: 'Two centuries of papers, by year, author and journal.',
    link: 'Literature',
    to: '/literature',
    icon: I.book
  },
  {
    title: 'Atlas',
    help: 'Species in each biogeographic realm, and which live nowhere else.',
    link: 'Open the atlas',
    to: '/atlas',
    icon: I.atlas
  },
  {
    title: 'Type specimens',
    help: 'Every holotype, lectotype and paratype, by museum.',
    link: 'Type catalogue',
    to: '/types',
    icon: I.types
  },
  {
    title: 'Specimens & records',
    help: 'Specimen records with photos and literature records, filtered and downloadable.',
    link: 'Browse records',
    to: '/specimens',
    icon: I.specimens
  }
]
</script>
