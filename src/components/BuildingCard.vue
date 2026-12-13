<script setup>
defineProps({ items: { type: Array, required: true } })
defineEmits(['open'])
</script>

<template>
  <div v-if="!items.length" class="row-button feature-row">
    <i class="bi bi-hammer" aria-hidden="true"></i>
    <span>
      <span class="row-title d-block">Nothing right now</span>
      <small class="muted">I'm not working on anything right now</small>
    </span>
  </div>
  <button v-for="item in items" :key="item.title" type="button" class="row-button feature-row" @click="$emit('open', item)">
    <i class="bi bi-hammer" aria-hidden="true"></i>
    <span>
      <span class="row-title d-block">{{ item.title }}</span>
      <small class="muted d-block">{{ item.summary }}</small>
      <span class="status">{{ item.status }}</span>
    </span>
  </button>
</template>
