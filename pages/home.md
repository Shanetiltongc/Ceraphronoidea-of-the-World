---
title: Ceraphronoidea of the World
lead: Taxon pages for the superfamily Ceraphronoidea (Hymenoptera)
project: Ceraphronoidea of the World
layout: fullwidth
---

<script setup>
import FamilyCards from '../components/FamilyCards.global.vue'
import StartHere from '../components/StartHere.global.vue'
</script>

<plate-strip
  src="/images/donadiola-francescae-slide.jpg"
  alt="Cleared slide of Donadiola francescae"
  taxon="Donadiola francescae"
  citation="Dessart, 1975"
  credit="Photo István Mikó"
  family="Megaspilidae"
  corner="bottom-left"
  :metrics="true"
>
<div class="cow-intro">
<h1 class="cow-title">{{ frontmatter.title }}</h1>
<div class="cow-search-row">
<div class="cow-search">
<autocomplete-otu class="w-full" />
</div>
<router-link class="cow-about-btn" to="/about">About</router-link>
</div>
</div>
</plate-strip>

<FamilyCards />

<StartHere />
