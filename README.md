<div align="center">

# 🎮 Steamfolio

**Meu portfólio inspirado no meu perfil da Steam, só que responsivo para celular.**

[![Nuxt](https://img.shields.io/badge/Nuxt-3-00DC82?style=for-the-badge&logo=nuxt&logoColor=white)](https://nuxt.com)
[![Vue](https://img.shields.io/badge/Vue-3-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Steam](https://img.shields.io/badge/Perfil_na_Steam-171A21?style=for-the-badge&logo=steam&logoColor=white)](https://steamcommunity.com/id/raubercs/)

</div>

---

## ✨ Sobre

O **Steamfolio** recria o visual de um perfil da Steam (fundo animado, moldura de avatar, nível, insígnia em destaque e vitrines) para apresentar quem eu sou, o que faço e o que já construí.

A Steam não tem um perfil responsivo. Aqui, o layout se adapta ao desktop, ao tablet e ao celular.

## 🧩 Seções

| Na Steam                   | No Steamfolio                                        |
| -------------------------- | ---------------------------------------------------- |
| Cabeçalho do perfil        | Foto, moldura, nível, resumo, contato e currículo    |
| Caixa de informações       | **Sobre mim**                                        |
| Vitrine de artes           | **Projetos em destaque**                             |
| Inventário                 | **Tecnologias**, com abas por categoria              |
| Atividade recente          | **Experiência profissional**                         |
| Insígnias                  | **Certificações**                                    |
| Grupos e amigos            | Formação e o Froid 🐶                                |
| Comentários                | Link para comentar no meu perfil da Steam            |

Os dados vêm do meu portfólio principal, [tulliorauber.com](https://tulliorauber.com). A foto, a moldura e o fundo animado são os do meu [perfil da Steam](https://steamcommunity.com/id/raubercs/).

## 📱 Responsividade

- **Desktop (> 1000px):** duas colunas, como na Steam.
- **Tablet (≤ 1000px):** a coluna lateral desce para baixo do cabeçalho.
- **Celular (≤ 600px):** uma coluna centralizada, contadores em grade e botões maiores para o toque.
- Com `prefers-reduced-motion` ativado, o vídeo de fundo vira uma imagem estática.

## 🚀 Rodando localmente

Requer [Node.js](https://nodejs.org) 20+ e [pnpm](https://pnpm.io) (ou `corepack pnpm`).

```bash
pnpm install     # instala as dependências
pnpm dev         # servidor em http://localhost:3000
pnpm generate    # gera o site estático em .output/public
```

## ✏️ Editando o conteúdo

Todo o conteúdo fica em [`data/profile.ts`](data/profile.ts): perfil, links, projetos, tecnologias, experiência, certificações, formação e jogos. O tempo de experiência é calculado automaticamente. Não é preciso mexer nos componentes para atualizar o portfólio.

## 📁 Estrutura

```
├── assets/           # avatar da Steam e CSS global
├── public/           # imagens dos projetos
├── components/       # ProfileHeader, ProfileSidebar, ShowcaseBox
├── data/profile.ts   # todo o conteúdo do portfólio
├── layouts/          # fundo animado e container
└── pages/index.vue   # página principal com as vitrines
```

---

<div align="center">

Feito por **Tullio Rauber** · *"Já que chegou até aqui, deixa um comentário bacana aí pra mim!"*

</div>
