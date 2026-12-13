<script setup>
import { formatDate } from '../utils/date.js'

defineProps({ items: { type: Array, required: true } })
defineEmits(['open'])
</script>

<template>
  <ol class="timeline">
    <li v-for="item in items" :key="item.title + item.date">
      <button type="button" class="row-button journey-row" @click="$emit('open', item)">
        <span class="icon-box"><i class="bi" :class="item.icon" aria-hidden="true"></i></span>
        <span class="row-title">{{ item.title }}</span>
        <time :datetime="item.date">{{ formatDate(item.date) }}</time>
      </button>
    </li>
  </ol>
</template>
