<script setup>
import { computed, ref } from 'vue'
import HeroSection from './components/HeroSection.vue'
import SectionCard from './components/SectionCard.vue'
import PostList from './components/PostList.vue'
import JourneyTimeline from './components/JourneyTimeline.vue'
import BuildingCard from './components/BuildingCard.vue'
import ContactCard from './components/ContactCard.vue'
import SiteFooter from './components/SiteFooter.vue'
import BaseModal from './components/BaseModal.vue'
import { contacts } from './data/profile.js'
import { journey } from './data/journey.js'
import { building } from './data/building.js'
import { posts } from './utils/posts.js'
import { formatDate, newestFirst } from './utils/date.js'

const sortedJourney = [...journey].sort(newestFirst)

// Isi popup yang sedang dibuka: { type, item }
const active = ref(null)
const open = (type, item) => (active.value = { type, item })

const subtitle = computed(() => {
  const { type, item } = active.value
  if (type === 'post') return formatDate(item.date)
  if (type === 'journey') return [item.role, formatDate(item.date)].filter(Boolean).join(' · ')
  return item.status
})
</script>

<template>
  <div class="meteors" aria-hidden="true"><span v-for="n in 5" :key="n"></span></div>

  <main class="page">
    <HeroSection />

    <div class="row g-4">
      <div class="col-md-7">
        <SectionCard label="Posts" class="tall">
          <PostList :posts="posts" @open="open('post', $event)" />
        </SectionCard>
      </div>
      <div class="col-md-5">
        <SectionCard label="Journey" class="tall">
          <JourneyTimeline :items="sortedJourney" @open="open('journey', $event)" />
        </SectionCard>
      </div>
      <div class="col-md-6">
        <SectionCard label="Building" class="h-100">
          <BuildingCard :items="building" @open="open('building', $event)" />
        </SectionCard>
      </div>
      <div class="col-md-6">
        <SectionCard label="Contact" class="h-100">
          <ContactCard :contacts="contacts" />
        </SectionCard>
      </div>
    </div>

    <SiteFooter :contacts="contacts" />
  </main>

  <BaseModal v-if="active" :title="active.item.title" :subtitle="subtitle" @close="active = null">
    <!-- HTML berasal dari file markdown milik sendiri -->
    <article v-if="active.type === 'post'" class="markdown" v-html="active.item.html"></article>
    <template v-else>
      <p>{{ active.item.description }}</p>
      <ul v-if="active.item.highlights?.length">
        <li v-for="point in active.item.highlights" :key="point">{{ point }}</li>
      </ul>
      <div v-if="active.item.tags?.length" class="d-flex flex-wrap gap-2">
        <span v-for="tag in active.item.tags" :key="tag" class="badge text-bg-secondary">{{ tag }}</span>
      </div>
    </template>
  </BaseModal>
</template>
