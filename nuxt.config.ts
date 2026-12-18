// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ["@nuxtjs/i18n", "@nuxt/image"],
  css: ['~/assets/styles/main.css'],
  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'pt-BR',
    locales: [{ code: 'pt-BR', language: 'pt-BR' }],
  },
  app: {
    // No GitHub Pages o site fica em /steamfolio/ (BASE_PATH vem do workflow)
    baseURL: process.env.BASE_PATH || '/',
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Tullio Rauber | Portfólio',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'description', content: 'Portfólio de Tullio Rauber no estilo de um perfil da Steam.' },
        { name: 'theme-color', content: '#000000' },
      ],
      link: [{ rel: 'icon', href: `${process.env.BASE_PATH || '/'}favicon.ico` }],
    },
  },
})
