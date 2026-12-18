<template>
  <section class="showcase" :aria-labelledby="id">
    <h2 :id="id" class="showcase__title">{{ title }}</h2>
    <div class="showcase__body">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ title: string }>()
const slug = props.title
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')
const id = `showcase-${slug}`
</script>

<style scoped>
.showcase {
  background: var(--panel);
  border-radius: var(--radius);
  overflow: hidden;
}

.showcase__title {
  padding: 10px 12px;
  background: linear-gradient(to right, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.15) 100%);
  color: var(--text-bright);
  font-size: 18px;
  font-weight: 300;
  letter-spacing: 0.3px;
}

.showcase__body {
  padding: 12px;
}
</style>
