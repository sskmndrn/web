export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  colorMode: {
    preference: 'light',
  },
  runtimeConfig: {
    public: {
      // публичные переменные
    },
    dbHost: '',
    dbPort: 5432,
    dbName: '',
    dbUser: '',
    dbPassword: '',
    telegramBotToken: '',
    telegramChatId: '',
  },
  nitro: {
    experimental: {
      websocket: true
    }
  }
})