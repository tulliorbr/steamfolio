// Todo o conteúdo do portfólio fica aqui. Edite este arquivo para atualizar o site.
// Fonte: tulliorauber.com (repositório Portfolio) e o perfil da Steam.

const STEAM_ITEMS = 'https://shared.fastly.steamstatic.com/community_assets/images/items'
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'

type YearMonth = { year: number; month: number }

const MONTHS = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.']

export const formatMonth = (d: YearMonth) => `${MONTHS[d.month - 1]} ${d.year}`

const monthsBetween = (start: YearMonth, end: YearMonth) =>
  (end.year - start.year) * 12 + (end.month - start.month) + 1

export const formatDuration = (start: YearMonth, end: YearMonth) => {
  const total = monthsBetween(start, end)
  const years = Math.floor(total / 12)
  const months = total % 12
  const parts = []
  if (years) parts.push(`${years} ${years === 1 ? 'ano' : 'anos'}`)
  if (months) parts.push(`${months} ${months === 1 ? 'mês' : 'meses'}`)
  return parts.join(' e ')
}

const now = new Date()
const today: YearMonth = { year: now.getFullYear(), month: now.getMonth() + 1 }

// Início da carreira como desenvolvedor (MK Solutions, jul. 2022)
const careerStart: YearMonth = { year: 2022, month: 7 }
export const yearsOfExperience = Math.floor((monthsBetween(careerStart, today) - 1) / 12)

export const profile = {
  nickname: 'Rauber:)',
  realName: 'Tullio Rauber',
  role: 'Engenheiro de Software Full Stack',
  location: 'Santa Cruz do Sul, Rio Grande do Sul, Brasil',
  flag: 'https://community.fastly.steamstatic.com/public/images/countryflags/br.gif',
  // Moldura do avatar do perfil da Steam (animada) e versão estática para "reduzir movimento"
  avatarFrame: {
    animated: `${STEAM_ITEMS}/527230/18ec71cb7da1182d32164890bac8411a09e26e46.png`,
    still: `${STEAM_ITEMS}/527230/00c084f9b5f235c8010fcc2b50758674ab65182d.png`,
  },
  // Fundo animado do perfil da Steam
  background: {
    webm: `${STEAM_ITEMS}/1091500/994eb96bd85c1204e49f38da6e8e90180bdb93c4.webm`,
    mp4: `${STEAM_ITEMS}/1091500/8a28232308551d272424b70475a5c26d911fe6da.mp4`,
    poster: `${STEAM_ITEMS}/1091500/2f2692d068cb37afb353e8577b2c039da9fe7944.jpg`,
  },
  // Mesmo texto do resumo do perfil da Steam
  summary: [
    'SE VOCÊ ENTROU AQUI PARA OLHAR MEU PERFIL, SAIBA QUE TE AMO, LINDO(A)! <3',
    'Já que chegou até aqui, deixa um comentário bacana aí pra mim!',
  ],
  level: 21,
  featuredBadge: {
    name: `${yearsOfExperience}+ anos de experiência`,
    detail: 'Engenheiro de Software Full Stack',
    icon: `${STEAM_ITEMS}/730/400f2cdf69db174f5616038edbb7a3f8e917ae00.png`,
  },
  status: {
    label: 'Disponível para novos projetos',
    online: true,
  },
  email: 'raubert@outlook.com',
  resumeUrl: 'https://tulliorauber.com/curriculo.pdf',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tulliorrauber/' },
    { label: 'GitHub', url: 'https://github.com/tulliorbr' },
    { label: 'Instagram', url: 'https://www.instagram.com/raubertullio/' },
    { label: 'Steam', url: 'https://steamcommunity.com/id/raubercs/' },
  ],
  portfolioUrl: 'https://tulliorauber.com',
  steamUrl: 'https://steamcommunity.com/id/raubercs/',
}

// Vitrine "Caixa de informações"
export const about = {
  phrase: 'Do clique ao banco de dados, eu construo o caminho inteiro.',
  text: [
    'Sou bacharel em Engenharia de Software e atuo no desenvolvimento Full Stack, com experiência em arquitetura de software, desenvolvimento de produtos digitais e integração de sistemas, com maior foco no front-end.',
    'Contribuí com e-commerces, sistemas financeiros, aplicações corporativas e microsserviços, liderando melhorias de produto e times de desenvolvimento. Trabalho com React, Vue, TypeScript, C# .NET, Node.js, Python, PHP, SQL e Azure.',
  ],
}

// "Artwork showcase" -> projetos em destaque. O primeiro aparece em tamanho grande.
export const projects = [
  {
    title: 'ElevenTickets',
    year: 2025,
    description:
      'Plataforma de venda de ingressos para eventos em todo o Brasil. Liderei o front-end e reescrevi o e-commerce do zero, que já faturou mais de R$ 3 milhões.',
    image: '/projects/eleventickets-home.webp',
    alt: 'Página inicial da ElevenTickets, com banner de evento em destaque, busca e categorias de eventos',
    tags: ['Vue', 'TypeScript', 'Vite', 'Pinia', 'Vuetify', 'Konva', 'Cypress'],
    url: 'https://eleventickets.com',
  },
  {
    title: 'Psycat',
    year: 2026,
    description:
      'Sistema completo de gestão para consultórios de psicologia, com agenda, prontuário, financeiro e um assistente com IA.',
    image: '/projects/psycat-lp.webp',
    alt: 'Landing page do Psycat, com chamada para os planos e uma prévia da agenda semanal',
    tags: ['Next.js', 'React', 'PostgreSQL', 'Stripe', 'Claude', 'Google Cloud'],
    url: 'https://psycat.online',
  },
  {
    title: 'Landing page Blanka Finoketti',
    year: 2026,
    description:
      'Landing page de uma psicóloga, com cenas 3D leves, animações suaves e SEO pensado para buscadores e assistentes de IA.',
    image: '/projects/blanka-lp.webp',
    alt: 'Landing page da psicóloga Blanka Finoketti, com título em destaque e uma forma 3D colorida',
    tags: ['React', 'Tailwind CSS', 'Three.js', 'Storybook', 'Playwright'],
    url: 'https://blankapsico.com',
  },
]

// "Inventário" -> tecnologias, agrupadas como as abas de jogos do inventário da Steam
type Tech = { name: string; icon?: string; invert?: boolean }

const icon = (path: string) => `${DEVICON}/${path}.svg`

export const techGroups: { name: string; items: Tech[] }[] = [
  {
    name: 'Linguagens',
    items: [
      { name: 'TypeScript', icon: icon('typescript/typescript-original') },
      { name: 'JavaScript', icon: icon('javascript/javascript-original') },
      { name: 'C#', icon: icon('csharp/csharp-original') },
      { name: 'Python', icon: icon('python/python-original') },
      { name: 'PHP', icon: icon('php/php-original') },
      { name: 'SQL', icon: icon('azuresqldatabase/azuresqldatabase-original') },
    ],
  },
  {
    name: 'Front-end',
    items: [
      { name: 'React', icon: icon('react/react-original') },
      { name: 'Vue', icon: icon('vuejs/vuejs-original') },
      { name: 'Next.js', icon: icon('nextjs/nextjs-original'), invert: true },
      { name: 'Nuxt', icon: icon('nuxtjs/nuxtjs-original') },
      { name: 'React Native', icon: icon('react/react-original') },
      { name: 'Redux', icon: icon('redux/redux-original') },
      { name: 'Pinia' },
      { name: 'Vuex', icon: icon('vuejs/vuejs-original') },
      { name: 'Vuetify', icon: icon('vuetify/vuetify-original') },
      { name: 'Tailwind CSS', icon: icon('tailwindcss/tailwindcss-original') },
      { name: 'HTML e CSS', icon: icon('html5/html5-original') },
      { name: 'Sass', icon: icon('sass/sass-original') },
      { name: 'Vite', icon: icon('vitejs/vitejs-original') },
      { name: 'TanStack Query' },
      { name: 'Motion' },
      { name: 'Three.js', icon: icon('threejs/threejs-original'), invert: true },
      { name: 'React Three Fiber', icon: icon('threejs/threejs-original'), invert: true },
      { name: 'Storybook', icon: icon('storybook/storybook-original') },
      { name: 'Electron', icon: icon('electron/electron-original') },
      { name: 'Konva' },
      { name: 'Chart.js', icon: icon('chartjs/chartjs-original') },
      { name: 'i18n' },
    ],
  },
  {
    name: 'Back-end',
    items: [
      { name: 'Node.js', icon: icon('nodejs/nodejs-original') },
      { name: 'NestJS', icon: icon('nestjs/nestjs-original') },
      { name: 'Express', icon: icon('express/express-original'), invert: true },
      { name: '.NET', icon: icon('dotnetcore/dotnetcore-original') },
      { name: 'Prisma', icon: icon('prisma/prisma-original'), invert: true },
      { name: 'APIs REST' },
      { name: 'Microsserviços' },
      { name: 'Zod' },
      { name: 'Stripe' },
      { name: 'WhatsApp (Baileys)' },
    ],
  },
  {
    name: 'Dados',
    items: [
      { name: 'PostgreSQL', icon: icon('postgresql/postgresql-original') },
      { name: 'SQL Server', icon: icon('microsoftsqlserver/microsoftsqlserver-original') },
      { name: 'MySQL', icon: icon('mysql/mysql-original') },
      { name: 'Redis', icon: icon('redis/redis-original') },
      { name: 'ETL' },
      { name: 'Neon' },
    ],
  },
  {
    name: 'Cloud e DevOps',
    items: [
      { name: 'Azure', icon: icon('azure/azure-original') },
      { name: 'Google Cloud', icon: icon('googlecloud/googlecloud-original') },
      { name: 'Docker', icon: icon('docker/docker-original') },
      { name: 'Azure DevOps', icon: icon('azuredevops/azuredevops-original') },
      { name: 'GitHub Actions', icon: icon('githubactions/githubactions-original') },
      { name: 'Git', icon: icon('git/git-original') },
      { name: 'Linux', icon: icon('linux/linux-original') },
      { name: 'Firebase', icon: icon('firebase/firebase-original') },
      { name: 'Bitbucket Pipelines', icon: icon('bitbucket/bitbucket-original') },
    ],
  },
  {
    name: 'Inteligência artificial',
    items: [
      { name: 'LLMs' },
      { name: 'OpenAI' },
      { name: 'Claude', icon: icon('claude/claude-original') },
      { name: 'Prompt engineering' },
      { name: 'Agentes de IA' },
      { name: 'MCP' },
      { name: 'Whisper (Transformers.js)' },
    ],
  },
  {
    name: 'Qualidade e processo',
    items: [
      { name: 'Jest', icon: icon('jest/jest-plain') },
      { name: 'Vitest', icon: icon('vitest/vitest-original') },
      { name: 'Playwright', icon: icon('playwright/playwright-original') },
      { name: 'Cypress', icon: icon('cypressio/cypressio-original'), invert: true },
      { name: 'Scrum e Kanban' },
      { name: 'Figma', icon: icon('figma/figma-original') },
      { name: 'Google Analytics 4' },
    ],
  },
]

export const techCount = techGroups.reduce((sum, group) => sum + group.items.length, 0)

// "Atividade recente" -> experiência profissional (mais recente primeiro)
export const experience: {
  role: string
  company: string
  type: string
  start: YearMonth
  end: YearMonth
  summary: string
  tags: string[]
}[] = [
  {
    role: 'Desenvolvedor Full Stack Pleno',
    company: 'Data4Company',
    type: 'Tempo integral',
    start: { year: 2025, month: 9 },
    end: { year: 2026, month: 12 },
    summary:
      'Desenvolvi e mantive sistemas e microsserviços de ETL para dados financeiros de BPOs, garantindo integridade, automação e eficiência no tratamento de grandes volumes e evoluindo a arquitetura de integração.',
    tags: ['React', 'C# .NET 9', 'Python', 'PHP', 'Redis', 'Azure'],
  },
  {
    role: 'Desenvolvedor Front-end Pleno',
    company: 'IMPLY',
    type: 'Tempo integral',
    start: { year: 2023, month: 11 },
    end: { year: 2025, month: 9 },
    summary:
      'Liderei o time de front-end na reescrita completa do e-commerce de ingressos Eleventickets, que gerou mais de R$ 3 milhões, mantive o portal administrativo e internalizei as integrações de analytics e pixels, reduzindo custos com terceiros.',
    tags: ['Vue', 'Nuxt.js', 'Pinia', 'Vuetify'],
  },
  {
    role: 'Desenvolvedor Full Stack Pleno',
    company: 'AWRIGHT',
    type: 'Contrato',
    start: { year: 2023, month: 8 },
    end: { year: 2023, month: 11 },
    summary:
      'Desenvolvi sites e sistemas sob medida de ponta a ponta para clientes e liderei, em 3 meses, o MVP de um sistema de gestão de mega projetos para a CMPC.',
    tags: ['React', 'TypeScript', 'C#', 'ASP.NET Core', 'SQL Server'],
  },
  {
    role: 'Desenvolvedor de software júnior',
    company: 'MK Solutions',
    type: 'Remoto',
    start: { year: 2022, month: 7 },
    end: { year: 2023, month: 8 },
    summary:
      'Contribuí para o MVP de um ERP e de uma plataforma de gestão financeira, criando interfaces e integrando APIs de pagamento, com conciliação bancária, cobrança e fluxo de caixa.',
    tags: ['React', 'TypeScript', 'Next.js', 'Redux', 'Tailwind CSS'],
  },
  {
    role: 'Analista de suporte técnico',
    company: 'MK Solutions',
    type: 'Tempo integral',
    start: { year: 2021, month: 10 },
    end: { year: 2022, month: 7 },
    summary:
      'Prestei suporte técnico avançado por chat e acesso remoto, instalando e configurando ERPs e servidores RADIUS para clientes, e fui reconhecido pela empresa pelo alto volume de atendimentos com qualidade.',
    tags: ['Linux', 'PostgreSQL', 'MikroTik', 'Proxmox', 'Jenkins'],
  },
]

// "Insígnias" -> certificações
export const certifications = [
  { name: 'Estrutura de Dados e Algoritmos', issuer: 'Hubla', issued: 'ago. 2026', url: '' },
  {
    name: 'JavaScript Essentials 1 (JSE)',
    issuer: 'Cisco Networking Academy',
    issued: 'ago. 2022',
    url: 'https://edube.org/learn/netacad-resources-javascript-essentials-1-0-eng/javascript-essentials-faq-4',
  },
  { name: 'React Js do zero ao avançado na prática', issuer: 'Udemy', issued: 'ago. 2022', url: '' },
  {
    name: 'React: Abstraindo seu CSS com Styled Components',
    issuer: 'Alura',
    issued: 'ago. 2022',
    url: 'https://cursos.alura.com.br/certificate/7d37b4bf-e0ec-48ef-9ab8-83a759c6bbae',
  },
  {
    name: 'React: Escrevendo com TypeScript',
    issuer: 'Alura',
    issued: 'ago. 2022',
    url: 'https://cursos.alura.com.br/certificate/50255bb3-ae53-40ef-95e0-8794c29afbec',
  },
  {
    name: 'ReactJS',
    issuer: 'Coodesh',
    issued: 'ago. 2022',
    url: 'https://coodesh.com/share/certificate/8038f380-23a7-11ed-9234-3b1fc03df0a5',
  },
  { name: 'Trilha Fundamentar - Discover', issuer: 'Rocketseat', issued: 'jul. 2022', url: '' },
  {
    name: 'Python & MySQL',
    issuer: 'Udemy',
    issued: 'jul. 2021',
    url: 'https://www.udemy.com/certificate/UC-b003cd21-1914-4ac2-b551-276d856e7ebb/',
  },
  {
    name: 'Web Design: Construa Sites com PHP, HTML, CSS e JavaScript',
    issuer: 'Udemy',
    issued: 'jul. 2021',
    url: 'https://www.udemy.com/certificate/UC-2cb4cd7c-fe9e-4366-b27a-2645975cb79a/',
  },
]

// "Grupos" -> formação
export const education = [
  {
    name: 'UNOPAR - Universidade Norte do Paraná',
    detail: 'Bacharelado em Engenharia de Software · 2023 – 2026',
  },
  {
    name: 'SENAI/RS',
    detail: 'Técnico em Programação de computadores · 2021 – 2022 · 1100 horas',
  },
]

// "Amigos"
export const friends = [
  {
    name: 'Froid',
    detail: 'Shih Tzu · Diretor de fofura e QA de cochilos',
    photo: '/froid.jpeg',
  },
]

// Coluna da direita: contadores no estilo "Insígnias / Jogos / Inventário"
export const stats = [
  { label: 'Anos de experiência', value: `${yearsOfExperience}+` },
  { label: 'Projetos', value: projects.length },
  { label: 'Tecnologias', value: techCount },
  { label: 'Certificações', value: certifications.length },
]

// Jogos recentes do perfil da Steam
export const games = [
  {
    name: 'Counter-Strike 2',
    hours: '5.525 h registradas',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/capsule_184x69.jpg',
    url: 'https://store.steampowered.com/app/730/',
  },
  {
    name: 'A Plague Tale: Innocence',
    hours: '33 h registradas',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/752590/capsule_184x69.jpg',
    url: 'https://store.steampowered.com/app/752590/',
  },
]
