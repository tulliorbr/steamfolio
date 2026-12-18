<template>
  <div class="profile">
    <ProfileHeader />

    <div class="body">
      <div class="main">
        <ShowcaseBox title="Sobre mim">
          <div class="about">
            <p class="about__phrase">{{ about.phrase }}</p>
            <p v-for="paragraph in about.text" :key="paragraph">{{ paragraph }}</p>
            <a :href="profile.portfolioUrl" target="_blank" rel="noopener">Ver portfólio completo em tulliorauber.com</a>
          </div>
        </ShowcaseBox>

        <ShowcaseBox title="Projetos em destaque">
          <div class="projects">
            <a
              v-for="(project, index) in projects"
              :key="project.title"
              class="project"
              :class="{ 'project--featured': index === 0 }"
              :href="project.url"
              target="_blank"
              rel="noopener"
            >
              <div class="project__image">
                <img :src="asset(project.image)" :alt="project.alt" loading="lazy" />
              </div>
              <div class="project__info">
                <h3 class="project__title">{{ project.title }}</h3>
                <span class="project__meta">{{ project.year }} · {{ hostname(project.url) }}</span>
                <p class="project__description">{{ project.description }}</p>
                <ul class="tags">
                  <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
                </ul>
              </div>
            </a>
          </div>
        </ShowcaseBox>

        <ShowcaseBox :title="`Inventário de tecnologias (${techCount})`">
          <div class="tabs" role="tablist" aria-label="Categorias de tecnologias">
            <button
              v-for="tab in tabs"
              :key="tab.name"
              type="button"
              role="tab"
              class="tab"
              :class="{ 'tab--active': tab.name === activeTab }"
              :aria-selected="tab.name === activeTab"
              @click="activeTab = tab.name"
            >
              {{ tab.name }} <span class="tab__count">({{ tab.items.length }})</span>
            </button>
          </div>
          <label class="tab-select">
            <span class="visually-hidden">Categoria de tecnologias</span>
            <select v-model="activeTab">
              <option v-for="tab in tabs" :key="tab.name" :value="tab.name">
                {{ tab.name }} ({{ tab.items.length }})
              </option>
            </select>
          </label>
          <ul class="skills" role="tabpanel" :aria-label="activeTab">
            <li v-for="skill in activeItems" :key="skill.name" class="skill" :title="skill.name">
              <img
                v-if="skill.icon"
                :src="skill.icon"
                :class="{ 'skill__icon--invert': skill.invert }"
                width="48"
                height="48"
                alt=""
                loading="lazy"
              />
              <span v-else class="skill__initials" aria-hidden="true">{{ initials(skill.name) }}</span>
              <span>{{ skill.name }}</span>
            </li>
          </ul>
        </ShowcaseBox>

        <ShowcaseBox title="Atividade recente">
          <ul class="activity">
            <li v-for="job in experience" :key="job.company + job.start.year + job.start.month" class="job">
              <div class="job__head">
                <span class="job__logo" aria-hidden="true">{{ job.company[0] }}</span>
                <div class="job__name">
                  <h3>{{ job.role }}</h3>
                  <span>{{ job.company }} · {{ job.type }}</span>
                </div>
                <div class="job__time">
                  <div>{{ formatDuration(job.start, job.end) }} registrados</div>
                  <div>{{ formatMonth(job.start) }} – {{ formatMonth(job.end) }}</div>
                </div>
              </div>
              <div class="job__body">
                <p>{{ job.summary }}</p>
                <ul class="tags">
                  <li v-for="tag in job.tags" :key="tag">{{ tag }}</li>
                </ul>
              </div>
            </li>
          </ul>
        </ShowcaseBox>

        <ShowcaseBox :title="`Insígnias: certificações (${certifications.length})`">
          <ul class="badges">
            <li v-for="cert in certifications" :key="cert.name">
              <component
                :is="cert.url ? 'a' : 'div'"
                class="cert"
                v-bind="cert.url ? { href: cert.url, target: '_blank', rel: 'noopener' } : {}"
              >
                <span class="cert__icon" aria-hidden="true">{{ cert.issuer[0] }}</span>
                <div>
                  <div class="cert__name">{{ cert.name }}</div>
                  <div class="cert__detail">{{ cert.issuer }} · {{ cert.issued }}</div>
                </div>
              </component>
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
import {
  about,
  certifications,
  experience,
  formatDuration,
  formatMonth,
  profile,
  projects,
  techCount,
  techGroups,
} from '~/data/profile'

const asset = useAsset()

useHead({
  title: `${profile.realName} | ${profile.role}`,
})

// Aba "Principais" com a stack do dia a dia; as outras vêm dos grupos
const MAIN_STACK = ['TypeScript', 'JavaScript', 'React', 'Vue', 'Next.js', 'Nuxt', 'Node.js', 'C#', '.NET', 'Python', 'PHP', 'PostgreSQL', 'Azure', 'Docker']
const allItems = techGroups.flatMap((group) => group.items)
const tabs = [
  { name: 'Principais', items: MAIN_STACK.map((name) => allItems.find((item) => item.name === name)!).filter(Boolean) },
  ...techGroups,
]

const activeTab = ref(tabs[0].name)
const activeItems = computed(() => tabs.find((tab) => tab.name === activeTab.value)?.items ?? [])

const initials = (name: string) =>
  name
    .replace(/\(.*\)/, '')
    .split(/[\s.-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

const hostname = (url: string) => new URL(url).hostname
</script>

<style scoped>
.profile {
  background: rgba(10, 10, 14, 0.72);
  backdrop-filter: blur(2px);
  border-radius: var(--radius);
}

.body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 308px;
  align-items: start;
  gap: 16px;
  padding: 16px 24px 24px;
  background:
    radial-gradient(farthest-corner at top left, rgba(255, 0, 140, 0.1), transparent 600px),
    radial-gradient(farthest-side at top right, rgba(0, 240, 255, 0.1), transparent 500px);
}

.main {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tags li {
  padding: 2px 7px;
  background: rgba(103, 193, 245, 0.2);
  border-radius: 2px;
  color: var(--link);
  font-size: 11px;
}

/* Sobre mim */
.about {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
}

.about__phrase {
  color: var(--text-bright);
  font-size: 18px;
  font-weight: 300;
}

/* Projetos: o primeiro ocupa a largura toda, os outros ficam em grade */
.projects {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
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

.project:hover {
  background: rgba(103, 193, 245, 0.12);
  color: inherit;
  transform: translateY(-2px);
}

.project--featured {
  grid-column: 1 / -1;
  flex-direction: row;
}

.project__image {
  aspect-ratio: 16 / 10;
  background: rgba(0, 0, 0, 0.4);
  overflow: hidden;
}

.project__image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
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
  font-size: 16px;
  font-weight: 400;
}

.project--featured .project__title {
  font-size: 22px;
  font-weight: 300;
}

.project__meta {
  color: var(--link);
  font-size: 12px;
}

.project__description {
  flex: 1;
  color: var(--text-muted);
  font-size: 13px;
}

/* Inventário: abas por categoria e grade de itens */
/* Abas no estilo das abas de jogos do inventário da Steam: quebram linha em vez de rolar */
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  border-bottom: 2px solid #3a6a8c;
}

.tab {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 7px 12px 6px;
  border: none;
  border-radius: 3px 3px 0 0;
  background: linear-gradient(to bottom, rgba(42, 46, 54, 0.9), rgba(28, 31, 37, 0.9));
  color: #8f98a0;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.15s, background 0.15s;
}

.tab__count {
  color: #626a72;
  font-size: 12px;
}

.tab:hover {
  background: linear-gradient(to bottom, rgba(61, 68, 80, 0.95), rgba(42, 46, 54, 0.95));
  color: var(--text-bright);
}

.tab--active,
.tab--active:hover {
  background: linear-gradient(to bottom, #4b7ea3, #3a6a8c);
  color: var(--text-bright);
}

.tab--active .tab__count {
  color: #c6d4df;
}

/* Painel de itens "encaixado" embaixo das abas */
.tabs + .tab-select + .skills {
  padding: 10px;
  background: rgba(0, 0, 0, 0.35);
  border-radius: 0 0 3px 3px;
}

/* Seletor do celular, como o dropdown de jogos do app da Steam */
.tab-select {
  display: none;
  position: relative;
  margin-bottom: 8px;
}

.tab-select::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 14px;
  width: 8px;
  height: 8px;
  border-right: 2px solid var(--link);
  border-bottom: 2px solid var(--link);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}

.tab-select select {
  width: 100%;
  min-height: 44px;
  padding: 0 40px 0 12px;
  border: 1px solid #3a6a8c;
  border-radius: 3px;
  background: linear-gradient(to bottom, #2a3f5a, #1b2838);
  color: var(--text-bright);
  font: inherit;
  font-size: 15px;
  appearance: none;
  cursor: pointer;
}

.tab-select option {
  background: #1b2838;
  color: var(--text);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.skills {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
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
  line-height: 1.25;
  text-align: center;
}

.skill img,
.skill__initials {
  width: 44px;
  height: 44px;
}

.skill__icon--invert {
  filter: invert(1);
}

.skill__initials {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(103, 193, 245, 0.5);
  border-radius: 6px;
  color: var(--link);
  font-size: 15px;
  font-weight: 700;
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

.job__logo {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, rgba(255, 0, 140, 0.35), rgba(0, 240, 255, 0.35));
  color: var(--text-bright);
  font-size: 24px;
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
  flex-shrink: 0;
  color: var(--text-muted);
  font-size: 12px;
  text-align: right;
}

.job__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  background: rgba(0, 0, 0, 0.2);
  font-size: 13px;
}

/* Certificações no formato da lista de insígnias */
.badges {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.cert {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 100%;
  padding: 8px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: var(--radius);
  color: inherit;
}

a.cert:hover {
  background: rgba(103, 193, 245, 0.12);
  color: inherit;
}

.cert__icon {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #fecc23, #997c52);
  color: #2a1f05;
  font-weight: 700;
}

.cert__name {
  color: var(--text-bright);
  font-size: 13px;
}

.cert__detail {
  color: var(--text-muted);
  font-size: 12px;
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

  .tabs {
    display: none;
  }

  .tab-select {
    display: block;
  }

  .tabs + .tab-select + .skills {
    padding: 0;
    background: none;
  }

  .skills {
    grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  }

  .skill img,
  .skill__initials {
    width: 36px;
    height: 36px;
  }

  .job__head {
    flex-wrap: wrap;
  }

  .job__logo {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }

  .job__time {
    flex-basis: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 4px 12px;
    text-align: left;
  }

  .badges {
    grid-template-columns: 1fr;
  }

  .comment .btn {
    width: 100%;
    min-height: 44px;
  }
}
</style>
