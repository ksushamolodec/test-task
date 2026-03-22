export default {
  mode: 'universal',
  
  head: {
    title: 'Users Management',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'Users management page' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { 
        rel: 'stylesheet', 
        href: 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;700&display=swap'
      },
      { 
        rel: 'stylesheet', 
        href: 'https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css'
      }
    ]
  },

  css: ['~/assets/scss/main.scss'],

  plugins: [
    '~/plugins/api.js'
  ],

  modules: [
    '@nuxtjs/vuetify'
  ],

  vuetify: {
    customVariables: ['~/assets/scss/variables.scss'],
    treeShake: true,
    defaultAssets: {
      font: false,
      icons: 'mdi'
    },
    theme: {
      dark: false,
      themes: {
        light: {
          primary: '#FFFFFF',
          secondary: '#EEEEEE',
          accent: '#FFD166',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107',
          background: '#FFFFFF'
        },
        dark: {
          primary: '#1E1E1E',
          secondary: '#2D2D2D',
          accent: '#FFD166',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107',
          background: '#121212'
        }
      }
    }
  },

  vite: {
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@import "~/assets/scss/variables.scss";'
      }
    }
  }
},

  build: {
    transpile: ['vuetify']
  },

  server: {
    port: 3000,
    host: 'localhost'
  }
}