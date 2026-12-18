<template>
  <div class="profile">
    <ProfileHeader />

    <div class="body">
      <div class="main">
        <ShowcaseBox title="Projetos em destaque">
          <div class="projects">
            <component
              :is="project.url ? 'a' : 'article'"
              v-for="(project, index) in projects"
              :key="project.title"
              class="project"
              :class="{ 'project--featured': index === 0 }"
              v-bind="project.url ? { href: project.url, target: '_blank', rel: 'noopener' } : {}"
            >
              <div class="project__image">
                <img v-if="project.image" :src="project.image" :alt="project.title" loading="lazy" />
                <span v-else aria-hidden="true">{{ project.title[0] }}</span>
              </div>
              <div class="project__info">
                <h3 class="project__title">{{ project.title }}</h3>
                <p class="project__description">{{ project.description }}</p>
                <ul class="tags">
                  <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
                </ul>
              </div>
            </component>
          </div>
        </ShowcaseBox>

        <ShowcaseBox title="Inventário de tecnologias">
          <ul class="skills">
            <li v-for="skill in skills" :key="skill.name" class="skill" :title="skill.name">
              <img :src="skill.icon" width="48" height="48" alt="" loading="lazy" />
              <span>{{ skill.name }}</span>
            </li>
          </ul>
        </ShowcaseBox>

        <ShowcaseBox title="Atividade recente">
          <ul class="activity">
            <li v-for="job in experience" :key="job.role + job.company" class="job">
              <div class="job__head">
                <img :src="job.icon" width="64" height="64" alt="" loading="lazy" />
                <div class="job__name">
                  <h3>{{ job.role }}</h3>
                  <span>{{ job.company }}</span>
                </div>
                <div class="job__time">
                  <div>{{ job.period }}</div>
                  <div>{{ job.lastActivity }}</div>
                </div>
              </div>
              <div v-if="job.achievements.length" class="job__achievements">
                <span class="job__label">Conquistas</span>
                <ul>
                  <li v-for="item in job.achievements" :key="item">{{ item }}</li>
                </ul>
              </div>
            </li>
          </ul>
        </ShowcaseBox>

        <ShowcaseBox title="Comentários">
          <div class="comment">
            <p>{{ profile.summary[1] }}</p>
            <a class="btn" :href="`${profile.steamUrl}#commentthread`" target="_blank" rel="noopener">
              Comentar no meu perfil da Steam
            </a>
          </div>
        </ShowcaseBox>
      </div>

      <ProfileSidebar class="aside" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { experience, profile, projects, skills } from '~/data/profile'

useHead({
  title: `${profile.realName} | Portfólio`,
})
</script>

<style scoped>
.profile {
  background: rgba(0, 0, 0, 0.35);
  border-radius: var(--radius);
}

.body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 308px;
  align-items: start;
  gap: 16px;
  padding: 16px 24px 24px;
  background:
    radial-gradient(farthest-corner at top left, rgba(9, 243, 153, 0.12), transparent 600px),
    radial-gradient(farthest-side at top right, rgba(252, 197, 16, 0.15), transparent 500px);
}

.main {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

/* Projetos: o primeiro ocupa a largura toda, os outros ficam em grade */
.projects {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 10px;
}

.project {
  display: flex;
  flex-direction: column;
  background: rgba(0, 0, 0, 0.3);
  border-radius: var(--radius);
  overflow: hidden;
  color: inherit;
  transition: background 0.15s, transform 0.15s;
}

a.project:hover {
  background: rgba(103, 193, 245, 0.12);
  transform: translateY(-2px);
}

.project--featured {
  grid-column: 1 / -1;
  flex-direction: row;
}

.project__image {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 9;
  background: linear-gradient(135deg, rgba(9, 243, 153, 0.2), rgba(252, 197, 16, 0.2));
  color: rgba(255, 255, 255, 0.5);
  font-size: 40px;
}

.project__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project--featured .project__image {
  flex: 0 0 55%;
}

.project__info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px 12px;
}

.project__title {
  color: var(--text-bright);
  font-size: 15px;
  font-weight: 400;
}

.project--featured .project__title {
  font-size: 20px;
  font-weight: 300;
}

.project__description {
  color: var(--text-muted);
  font-size: 13px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin: auto 0 0;
  padding: 4px 0 0;
  list-style: none;
}

.tags li {
  padding: 2px 7px;
  background: rgba(103, 193, 245, 0.2);
  border-radius: 2px;
  color: var(--link);
  font-size: 11px;
}

/* Tecnologias: grade de "itens do inventário" */
.skills {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.skill {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 4px 8px;
  background: radial-gradient(circle at top, rgba(62, 62, 62, 0.6), rgba(30, 30, 30, 0.7));
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius);
  font-size: 12px;
  text-align: center;
}

.skill img {
  width: 48px;
  height: 48px;
}

/* Experiência no formato "jogos recentes" */
.activity {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.job {
  background: rgba(0, 0, 0, 0.3);
  border-radius: var(--radius);
}

.job__head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
}

.job__head img {
  flex-shrink: 0;
  padding: 6px;
  background: rgba(0, 0, 0, 0.4);
}

.job__name {
  flex: 1;
  min-width: 0;
}

.job__name h3 {
  color: var(--text-bright);
  font-size: 17px;
  font-weight: 400;
}

.job__name span {
  color: var(--text-muted);
  font-size: 13px;
}

.job__time {
  color: var(--text-muted);
  font-size: 12px;
  text-align: right;
}

.job__achievements {
  padding: 8px 10px 10px;
  background: rgba(0, 0, 0, 0.2);
  font-size: 13px;
}

.job__label {
  color: var(--text-muted);
  font-size: 12px;
}

.job__achievements ul {
  margin: 4px 0 0;
  padding-left: 18px;
}

.comment {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

/* Tablet: coluna lateral desce para baixo do cabeçalho */
@media (max-width: 1000px) {
  .body {
    grid-template-columns: 1fr;
    padding: 16px;
  }

  .aside {
    grid-row: 1;
  }
}

/* Celular */
@media (max-width: 600px) {
  .profile {
    border-radius: 0;
  }

  .body {
    gap: 12px;
    padding: 12px 0 0;
  }

  .main {
    gap: 12px;
  }

  .main :deep(.showcase) {
    border-radius: 0;
  }

  .project--featured {
    flex-direction: column;
  }

  .projects {
    grid-template-columns: 1fr;
  }

  .skills {
    grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  }

  .skill img {
    width: 36px;
    height: 36px;
  }

  .job__head {
    flex-wrap: wrap;
  }

  .job__head img {
    width: 48px;
    height: 48px;
  }

  .job__time {
    flex-basis: 100%;
    display: flex;
    justify-content: space-between;
    text-align: left;
  }

  .comment .btn {
    width: 100%;
    min-height: 44px;
  }
}
</style>
