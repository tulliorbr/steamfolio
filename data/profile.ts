// Todo o conteúdo do portfólio fica aqui. Edite este arquivo para atualizar o site.
// Itens marcados com TODO são exemplos: troque pelos seus dados reais.

const devicon = (name: string, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`

export const profile = {
  nickname: 'Rauber:)',
  realName: 'Tullio Rohers Rauber',
  location: 'Santa Cruz do Sul, Rio Grande do Sul, Brasil',
  flag: 'https://community.akamai.steamstatic.com/public/images/countryflags/br.gif',
  avatarFrame:
    'https://cdn.akamai.steamstatic.com/steamcommunity/public/images/items/322330/beaee5e90d93bfafa5f5f55acb23abfd28ad180c.png',
  // Mesmo texto do resumo do perfil da Steam
  summary: [
    'SE VOCÊ ENTROU AQUI PARA OLHAR MEU PERFIL, SAIBA QUE TE AMO, LINDO(A)! <3',
    'Já que chegou até aqui, deixa um comentário bacana aí pra mim!',
  ],
  level: 21,
  featuredBadge: {
    name: '2 anos de experiência',
    detail: 'Desenvolvedor', // TODO: seu cargo
    icon: 'https://shared.fastly.steamstatic.com/community_assets/images/items/730/400f2cdf69db174f5616038edbb7a3f8e917ae00.png',
  },
  status: {
    label: 'Disponível para novos projetos',
    online: true,
  },
  links: [
    { label: 'GitHub', url: 'https://github.com/' }, // TODO: seu usuário
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' }, // TODO: seu perfil
    { label: 'Steam', url: 'https://steamcommunity.com/id/raubercs/' },
  ],
  email: '', // TODO: e-mail de contato (deixe vazio para esconder o botão)
  steamUrl: 'https://steamcommunity.com/id/raubercs/',
}

// "Item showcase" da Steam -> stack de tecnologias
export const skills = [
  { name: 'Vue.js', icon: devicon('vuejs') },
  { name: 'Nuxt', icon: devicon('nuxtjs') },
  { name: 'TypeScript', icon: devicon('typescript') },
  { name: 'JavaScript', icon: devicon('javascript') },
  { name: 'HTML5', icon: devicon('html5') },
  { name: 'CSS3', icon: devicon('css3') },
  { name: 'Node.js', icon: devicon('nodejs') },
  { name: 'Git', icon: devicon('git') },
  // TODO: adicione/remova tecnologias
]

// "Artwork showcase" -> projetos em destaque. O primeiro aparece em tamanho grande.
export const projects = [
  {
    title: 'Steamfolio',
    description:
      'Este portfólio: meu perfil da Steam recriado com Nuxt 3, só que responsivo para celular.',
    image:
      'https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/1272160/180e4ddb43b4c567670a3186c3c636ef93f6d0b1.JPG',
    tags: ['Nuxt', 'Vue', 'CSS'],
    url: '', // TODO: link do repositório ou deploy
  },
  {
    title: 'Projeto 2', // TODO
    description: 'Descreva aqui um projeto que você tem orgulho.',
    image: '',
    tags: ['TypeScript'],
    url: '',
  },
  {
    title: 'Projeto 3', // TODO
    description: 'Outro projeto: o problema, o que você fez e o resultado.',
    image: '',
    tags: ['Node.js'],
    url: '',
  },
]

// "Atividade recente" -> experiência profissional
export const experience = [
  {
    role: 'Desenvolvedor', // TODO
    company: 'Empresa atual', // TODO
    period: '2 anos de experiência',
    lastActivity: 'Atual',
    icon: devicon('vuejs'),
    achievements: [
      // TODO: conquistas reais
      'Desenvolvimento de interfaces com Vue e Nuxt',
      'Integração com APIs',
    ],
  },
]

// Coluna da direita: contadores no estilo "Insígnias / Jogos / Inventário"
export const stats = [
  { label: 'Anos de experiência', value: 2 },
  { label: 'Projetos', value: projects.length },
  { label: 'Tecnologias', value: skills.length },
  { label: 'Horas de CS2', value: '5.525' },
]

// "Grupos" -> formação, empresas e comunidades
export const groups = [
  // TODO: formação, empresas, comunidades
  {
    name: 'Formação',
    detail: 'Curso / instituição',
    icon: '',
  },
]

// Seção divertida: jogos recentes do perfil da Steam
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
