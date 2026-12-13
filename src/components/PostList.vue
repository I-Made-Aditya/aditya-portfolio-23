<script setup>
import { formatDate } from '../utils/date.js'

defineProps({ posts: { type: Array, required: true } })
defineEmits(['open'])
</script>

<template>
  <p v-if="!posts.length" class="muted p-2">No post yet.</p>
  <button v-for="post in posts" :key="post.slug" type="button" class="row-button post-row" @click="$emit('open', post)">
    <i class="bi" :class="post.icon" aria-hidden="true"></i>
    <span class="row-title">{{ post.title }}</span>
    <time :datetime="post.date">{{ formatDate(post.date) }}</time>
  </button>
</template>
