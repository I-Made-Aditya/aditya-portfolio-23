<script setup>
defineProps({ contacts: { type: Array, required: true } })
</script>

<template>
  <a
    v-for="contact in contacts"
    :key="contact.label"
    class="row-button contact-row"
    :href="contact.url"
    :target="contact.url.startsWith('mailto:') ? undefined : '_blank'"
    rel="noopener"
  >
    <i class="bi" :class="contact.icon" aria-hidden="true"></i>
    <span class="row-title">{{ contact.label }}</span>
    <small class="muted text-truncate">{{ contact.handle }}</small>
  </a>
</template>
