// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    baseURL: '/nuxtjs/',
  },
  // vue: {
  //   config: {
  //     ignoredElements: ['micro-app']
  //   }
  // },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ui: {
    fonts: false,
  },
  devServer: {
    port: 3005,
    cors: { 
      origin: '*',
      allowHeaders: '*',
     },
  },
  modules: [
    '@nuxt/image',
    '@nuxt/test-utils',
    '@nuxt/ui'
  ]
})