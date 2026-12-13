<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
const emit = defineEmits(['close'])
const dialog = ref(null)

// <dialog> bawaan browser sudah menangani tombol Esc dan fokus keyboard
onMounted(() => {
  dialog.value.showModal()
  document.body.style.overflow = 'hidden'
})
onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <dialog ref="dialog" class="modal-window" :aria-label="title" @close="emit('close')" @click.self="dialog.close()">
    <div class="modal-inner">
      <div class="modal-head">
        <div>
          <h3>{{ title }}</h3>
          <small v-if="subtitle" class="muted">{{ subtitle }}</small>
        </div>
        <button type="button" class="btn-close" aria-label="Tutup" @click="dialog.close()"></button>
      </div>
      <div class="modal-content-area"><slot /></div>
    </div>
  </dialog>
</template>
