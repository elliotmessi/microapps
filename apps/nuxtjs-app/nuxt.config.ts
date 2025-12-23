// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    baseURL: '/nuxtjs/',
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ui: {
    fonts: false,
  },
  devServer: {
    port: 3005,
  },
  modules: [
    '@nuxt/image',
    '@nuxt/test-utils',
    '@nuxt/ui'
  ]
})