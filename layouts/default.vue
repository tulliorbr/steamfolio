<template>
  <div class="page" :style="{ '--poster': `url(${background.poster})` }">
    <video class="background" playsinline autoplay muted loop aria-hidden="true" :poster="background.poster">
      <source :src="background.webm" type="video/webm" />
      <source :src="background.mp4" type="video/mp4" />
    </video>
    <main class="content">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'

const background = profile.background
</script>

<style scoped>
.page {
  min-height: 100vh;
  min-height: 100dvh;
}

.background {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  object-fit: cover;
}

.content {
  width: 100%;
  max-width: 976px;
  margin: 0 auto;
  padding: 96px 0 48px;
}

@media (max-width: 1000px) {
  .content {
    padding: 24px 12px 32px;
  }
}

@media (max-width: 600px) {
  .content {
    padding: 0 0 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .background {
    display: none;
  }
  .page {
    background: #000 var(--poster) center / cover fixed;
  }
}
</style>
