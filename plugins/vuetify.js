import Vue from 'vue'
import Vuetify from 'vuetify'
import 'vuetify/dist/vuetify.min.css'

Vue.use(Vuetify)

export default ({ app }) => {
  const vuetify = new Vuetify({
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
    },
    icons: {
      iconfont: 'mdi'
    }
  })

  app.vuetify = vuetify
  Vue.prototype.$vuetify = vuetify.framework
}