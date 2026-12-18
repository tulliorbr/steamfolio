<template>
  <aside class="sidebar">
    <div class="status" :class="{ 'status--online': profile.status.online }">
      <span class="status__title">{{ profile.status.online ? 'Online' : 'Offline' }}</span>
      <span class="status__label">{{ profile.status.label }}</span>
    </div>

    <ul class="stats">
      <li v-for="stat in stats" :key="stat.label">
        <span>{{ stat.label }}</span>
        <span class="stats__value">{{ stat.value }}</span>
      </li>
    </ul>

    <section v-if="groups.length" class="block">
      <h2 class="block__title">Grupos <span>{{ groups.length }}</span></h2>
      <ul class="list">
        <li v-for="group in groups" :key="group.name" class="list__item">
          <img v-if="group.icon" :src="group.icon" width="32" height="32" alt="" />
          <span v-else class="list__placeholder" aria-hidden="true">{{ group.name[0] }}</span>
          <div>
            <div class="list__name">{{ group.name }}</div>
            <div class="list__detail">{{ group.detail }}</div>
          </div>
        </li>
      </ul>
    </section>

    <section v-if="games.length" class="block">
      <h2 class="block__title">Fora do expediente</h2>
      <ul class="list">
        <li v-for="game in games" :key="game.name">
          <a class="game" :href="game.url" target="_blank" rel="noopener">
            <img :src="game.image" width="92" height="35" alt="" loading="lazy" />
            <div>
              <div class="list__name">{{ game.name }}</div>
              <div class="list__detail">{{ game.hours }}</div>
            </div>
          </a>
        </li>
      </ul>
    </section>
  </aside>
</template>

<script setup lang="ts">
import { games, groups, profile, stats } from '~/data/profile'
</script>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  background: var(--panel);
  border-radius: var(--radius);
}

.status {
  display: flex;
  flex-direction: column;
  color: var(--text-muted);
}

.status__title {
  font-size: 24px;
  font-weight: 300;
}

.status--online .status__title {
  color: var(--online);
}

.status__label {
  font-size: 13px;
}

.stats,
.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.stats li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 0;
  font-size: 15px;
}

.stats__value {
  color: var(--text-bright);
}

.block__title {
  margin-bottom: 8px;
  color: var(--text);
  font-size: 16px;
  font-weight: 400;
}

.block__title span {
  color: var(--text-muted);
}

.list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.list__item,
.game {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px;
  border-radius: var(--radius);
}

.game {
  color: inherit;
}

.game:hover {
  background: rgba(255, 255, 255, 0.06);
}

.game img {
  flex-shrink: 0;
}

.list__placeholder {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: rgba(103, 193, 245, 0.2);
  color: var(--link);
}

.list__name {
  color: var(--text-bright);
  font-size: 13px;
}

.list__detail {
  color: var(--text-muted);
  font-size: 12px;
}

/* No celular os contadores viram uma grade compacta */
@media (max-width: 600px) {
  .sidebar {
    padding: 16px;
    border-radius: 0;
  }

  .status {
    align-items: center;
    text-align: center;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }

  .stats li {
    flex-direction: column-reverse;
    align-items: center;
    gap: 0;
    padding: 10px 4px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: var(--radius);
    font-size: 12px;
    text-align: center;
  }

  .stats__value {
    font-size: 20px;
  }
}
</style>
