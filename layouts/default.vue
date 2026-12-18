<template>
  <div class="page">
    <video
      class="background"
      playsinline
      autoplay
      muted
      loop
      aria-hidden="true"
      poster="https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/1272160/180e4ddb43b4c567670a3186c3c636ef93f6d0b1.JPG"
    >
      <source
        src="https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/1272160/b3a767c82f40ab060368a341f88c9ea35e532277.webm"
        type="video/webm"
      />
      <source
        src="https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/1272160/1a44c57d0db1f5ce697124473aba9a16ede5846c.mp4"
        type="video/mp4"
      />
    </video>
    <main class="content">
      <slot />
    </main>
  </div>
</template>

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
    background: #000
      url("https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/1272160/180e4ddb43b4c567670a3186c3c636ef93f6d0b1.JPG")
      center / cover fixed;
  }
}
</style>
