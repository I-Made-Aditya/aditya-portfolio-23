<script setup>
defineProps({ contacts: { type: Array, required: true } })
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <small class="muted">© {{ year }}</small>
    <nav class="d-flex gap-2" aria-label="Social media">
      <a
        v-for="contact in contacts"
        :key="contact.label"
        class="social"
        :href="contact.url"
        :target="contact.url.startsWith('mailto:') ? undefined : '_blank'"
        rel="noopener"
        :aria-label="contact.label"
        :title="contact.label"
      >
        <i class="bi" :class="contact.icon" aria-hidden="true"></i>
      </a>
    </nav>
  </footer>
</template>
