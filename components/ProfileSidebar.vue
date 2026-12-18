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

    <section class="block">
      <h2 class="block__title">Formação <span>{{ education.length }}</span></h2>
      <ul class="list">
        <li v-for="item in education" :key="item.name" class="list__item">
          <span class="list__placeholder" aria-hidden="true">{{ item.name[0] }}</span>
          <div>
            <div class="list__name">{{ item.name }}</div>
            <div class="list__detail">{{ item.detail }}</div>
          </div>
        </li>
      </ul>
    </section>

    <section class="block">
      <h2 class="block__title">Amigos <span>{{ friends.length }}</span></h2>
      <ul class="list">
        <li v-for="friend in friends" :key="friend.name" class="list__item friend">
          <img :src="asset(friend.photo)" width="40" height="40" alt="" loading="lazy" />
          <div>
            <div class="list__name">{{ friend.name }}</div>
            <div class="list__detail friend__status">{{ friend.detail }}</div>
          </div>
        </li>
      </ul>
    </section>

    <section class="block">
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
import { education, friends, games, profile, stats } from '~/data/profile'

const asset = useAsset()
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

.friend img {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  object-fit: cover;
  border: 2px solid var(--online);
}

.friend__status {
  color: var(--online);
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
