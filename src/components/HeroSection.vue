<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
  <header class="hero">
    <div>
      <h1>Hey, I'm {{ profile.name }} </h1>
      <div>
        <span class="dash"></span> {{ profile.role }}
      </div>
      <p>{{ profile.tagline }}</p>
    </div>
    <img class="avatar" :src="profile.avatar" :alt="`Foto ${profile.name}`" width="115" height="115" />
  </header>
</template>
