<script setup>
defineProps({ label: { type: String, required: true } })
</script>

<template>
  <section class="section-card">
    <h2 class="section-label">{{ label }}</h2>
    <div class="section-body"><slot /></div>
  </section>
</template>
