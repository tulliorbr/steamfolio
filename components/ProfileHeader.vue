<template>
  <header class="header">
    <div class="avatar">
      <img class="avatar__photo" :src="avatar" width="166" height="166" alt="Foto de Tullio Rauber" />
      <picture class="avatar__frame" aria-hidden="true">
        <source media="(prefers-reduced-motion: reduce)" :srcset="profile.avatarFrame.still" />
        <img :src="profile.avatarFrame.animated" width="204" height="204" alt="" />
      </picture>
    </div>

    <div class="identity">
      <h1 class="identity__nick">{{ profile.nickname }}</h1>
      <p class="identity__real">
        <span class="identity__name">{{ profile.realName }}</span>
        <span class="identity__location">
          <img :src="profile.flag" width="16" height="11" alt="Brasil" />
          {{ profile.location }}
        </span>
      </p>
      <div class="identity__summary">
        <p v-for="line in profile.summary" :key="line">{{ line }}</p>
      </div>
    </div>

    <div class="side">
      <div class="level">
        <span>Nível</span>
        <span class="level__circle" :class="levelClass">{{ profile.level }}</span>
      </div>

      <div class="badge">
        <img :src="profile.featuredBadge.icon" width="54" height="54" alt="" aria-hidden="true" />
        <div>
          <div class="badge__name">{{ profile.featuredBadge.name }}</div>
          <div class="badge__detail">{{ profile.featuredBadge.detail }}</div>
        </div>
      </div>

      <div class="actions">
        <a v-if="profile.email" class="btn btn--primary" :href="`mailto:${profile.email}`">Contratar</a>
        <a v-if="profile.resumeUrl" class="btn btn--primary" :href="profile.resumeUrl" target="_blank" rel="noopener">
          Currículo
        </a>
        <a
          v-for="link in profile.links"
          :key="link.label"
          class="btn"
          :href="link.url"
          target="_blank"
          rel="noopener"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import avatar from '~/assets/avatar.jpg'
import { profile } from '~/data/profile'

// A Steam muda a cor do círculo de nível a cada dezena
const levelClass = `lvl-${Math.min(Math.floor(profile.level / 10) * 10, 90)}`
</script>

<style scoped>
.header {
  display: grid;
  grid-template-columns: 166px 1fr 280px;
  gap: 24px 32px;
  padding: 32px 24px 24px 40px;
  background:
    radial-gradient(farthest-side at bottom right, rgba(0, 240, 255, 0.18), transparent 800px),
    radial-gradient(farthest-corner at bottom left, rgba(255, 0, 140, 0.18), transparent 800px),
    rgba(10, 10, 14, 0.8);
  border-radius: var(--radius) var(--radius) 0 0;
}

.avatar {
  position: relative;
  width: 166px;
  height: 166px;
}

.avatar__photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar__frame {
  position: absolute;
  top: -12.05%;
  left: -12.05%;
  width: 124.1%;
  height: 124.1%;
  max-width: none;
  pointer-events: none;
}

.avatar__frame img {
  display: block;
  width: 100%;
  height: 100%;
}

.identity {
  min-width: 0;
}

.identity__nick {
  color: var(--text-bright);
  font-size: 24px;
  font-weight: 400;
  word-break: break-word;
}

.identity__real {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 10px;
  margin-top: 4px;
  color: var(--text-muted);
  font-size: 13px;
}

.identity__name {
  color: var(--text);
}

.identity__location {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.identity__summary {
  margin-top: 18px;
  font-size: 13px;
  word-break: break-word;
}

.identity__summary p:first-child {
  font-weight: 700;
}

.identity__summary p + p {
  margin-top: 8px;
}

.side {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.level {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-bright);
  font-size: 24px;
  font-weight: 300;
}

.level__circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 2px solid #9b9b9b;
  border-radius: 50%;
  font-size: 16px;
}

.lvl-10 { border-color: #c02942; }
.lvl-20 { border-color: #d95b43; }
.lvl-30 { border-color: #fecc23; }
.lvl-40 { border-color: #467a3c; }
.lvl-50 { border-color: #4e8ddb; }
.lvl-60 { border-color: #7652c9; }
.lvl-70 { border-color: #c252c9; }
.lvl-80 { border-color: #542437; }
.lvl-90 { border-color: #997c52; }

.badge {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: var(--radius);
}

.badge__name {
  color: var(--text-bright);
}

.badge__detail {
  color: var(--text-muted);
  font-size: 12px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* Tablet: a coluna lateral desce para baixo do nome */
@media (max-width: 1000px) {
  .header {
    grid-template-columns: 140px 1fr;
    padding: 28px 20px 20px 32px;
  }

  .avatar {
    width: 140px;
    height: 140px;
  }

  .side {
    grid-column: 1 / -1;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
  }

  .actions {
    margin-left: auto;
  }
}

/* Celular: tudo centralizado em uma coluna */
@media (max-width: 600px) {
  .header {
    grid-template-columns: 1fr;
    justify-items: center;
    gap: 20px;
    padding: 36px 16px 20px;
    text-align: center;
    border-radius: 0;
  }

  .avatar {
    width: 120px;
    height: 120px;
  }

  .identity__real {
    justify-content: center;
  }

  .identity__summary {
    margin-top: 14px;
  }

  .side {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .level {
    justify-content: center;
  }

  .badge {
    text-align: left;
  }

  .actions {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    margin-left: 0;
  }

  .actions .btn {
    min-height: 44px;
  }
}
</style>
