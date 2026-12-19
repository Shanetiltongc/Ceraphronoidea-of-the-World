---
title: About
contact_email: Istvan.Miko@unh.edu
citation: Ceraphronoidea of the World. Taxon pages served from TaxonWorks.
layout: fullwidth
---

<script setup>
import CuratedDatabase from '../components/CuratedDatabase.global.vue'
</script>

<plate-strip
  src="/images/about-crassicornis-strip.jpg"
  alt="Head and antenna of Ceraphron crassicornis"
  taxon="Ceraphron crassicornis"
  citation="Harrington, 1899"
  credit="Photo István Mikó"
  family="Ceraphronidae"
  corner="bottom-right"
>
<div class="cow-intro cow-intro--about">
<h1 class="cow-title">{{ frontmatter.title }}</h1>
<p class="cow-lead">Taxon pages for the superfamily Ceraphronoidea (Hymenoptera).</p>
<p class="cow-blurb">
Nomenclature follows Johnson &amp; Musetti (2004), <i>Catalog of Systematic Literature of the Superfamily Ceraphronoidea (Hymenoptera)</i>, which originally covered Ceraphronidae, Megaspilidae, and the extinct Stigmaphronidae; current classification does not. Stigmaphronidae, Radiophronidae, and <i>Ceospilus</i> are no longer placed in Ceraphronoidea.
</p>
<div class="cow-intro__wasps">
<p class="cow-kicker">The wasps</p>
<h2 class="cow-intro__wasps-title">Small, everywhere, and barely known</h2>
<p class="cow-lead">Ceraphronoidea are tiny parasitoid wasps, usually one to four millimetres long. Living families are Ceraphronidae and Megaspilidae. Many species are still undescribed.</p>
</div>
</div>
</plate-strip>

<div class="cow-about">

<CuratedDatabase />

<section class="cow-miles" aria-label="Milestones">
<p class="cow-kicker">Milestones</p>
<h2>From a catalogue to a living database</h2>
<ol class="cow-miles__line">
<li>
<span class="cow-miles__year">1807</span>
<b>First publications</b>
<span>The oldest reference in the database.</span>
</li>
<li>
<span class="cow-miles__year">2004</span>
<b>World catalogue</b>
<span>Johnson &amp; Musetti publish the catalogue of the systematic literature of Ceraphronoidea.</span>
</li>
<li>
<span class="cow-miles__year">2010</span>
<b>Anatomy ontology</b>
<span>The Hymenoptera Anatomy Ontology gives a shared vocabulary for describing these wasps.</span>
</li>
<li>
<span class="cow-miles__year">2026</span>
<b>This website</b>
<span>Ceraphronoidea of the World goes online, built live from TaxonWorks.</span>
</li>
<li class="is-next">
<span class="cow-miles__year">Next</span>
<b>Data releases</b>
<span>Versioned releases with a DOI on Zenodo, and more images and host records.</span>
</li>
</ol>
</section>

<h2>Contributors</h2>

<div class="cow-contributors">

<div class="cow-contributor">
<div class="cow-contributor__photo">
<img src="/images/shane-tilton-photo.jpg" alt="Shane Tilton" />
</div>
<div class="cow-contributor__body">
<h3>Shane Tilton</h3>
<p class="cow-contributor__role">Data Manager, Bioinformatician, and Taxon Pages Developer</p>
<p>Bachelor of Science in Business Management, University of New Hampshire.</p>
</div>
</div>

<div class="cow-contributor">
<div class="cow-contributor__photo cow-contributor__photo--empty" aria-hidden="true"></div>
<div class="cow-contributor__body">
<h3>Davide Dal Pos</h3>
<p class="cow-contributor__role">Website tools</p>
<p>Atlas, hosts and interactions, type catalogue, fossils, specimens, literature, and citation tools.</p>
</div>
</div>

<div class="cow-contributor">
<div class="cow-contributor__photo cow-contributor__photo--crop-top">
<img src="/images/istvan-miko-photo.webp" alt="István Mikó" />
</div>
<div class="cow-contributor__body">
<h3>István Mikó</h3>
<p class="cow-contributor__role">Collections Manager, UNH Collection of Insects and Other Arthropods</p>
<p>Collections Manager, Insects and Other Arthropods, Biological Sciences, UNH Collections.</p>
<p>Ph.D., Szeged University, Environmental Science. M.S., Szeged University, Biology.</p>
<p>
Email: <a href="mailto:Istvan.Miko@unh.edu">Istvan.Miko@unh.edu</a><br>
Phone: (603) 862-2488<br>
Office: Spaulding Hall, Room 201m, Durham, NH 03824
</p>
</div>
</div>

<div class="cow-contributor cow-contributor--invite">
<div class="cow-contributor__photo cow-contributor__photo--invite" aria-hidden="true">+</div>
<div class="cow-contributor__body">
<h3>Join the Project</h3>
<p class="cow-contributor__role">Become a Contributor</p>
<p>This project is open to collaborators working on Ceraphronoidea taxonomy, imaging, or data curation. <a href="mailto:Istvan.Miko@unh.edu">Get in touch</a> if you would like to contribute.</p>
</div>
</div>

</div>

<h2>Photographs</h2>

<p>Specimen photographs on this site are by <strong>István Mikó</strong>.</p>

<h2>Citing</h2>

<ul>
<li>This website — {{ frontmatter.citation }}</li>
<li>Individual taxon pages — see the citation at the bottom of each page</li>
</ul>

<h2>Data</h2>

<p>Nomenclature follows Johnson &amp; Musetti (2004). Data are curated in a <a href="https://taxonworks.org">TaxonWorks</a> project and served as JSON through the <a href="https://api.taxonworks.org">TaxonWorks API</a>.</p>

<h2>Technical</h2>

<p>Built with <a href="https://github.com/SpeciesFileGroup/taxonpages">TaxonPages</a>. Source and deployment: <a href="https://github.com/Shanetiltongc/Ceraphronoidea-of-the-World">Ceraphronoidea of the World</a>.</p>

</div>
