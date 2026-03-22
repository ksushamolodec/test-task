<template>
  <v-app>
    <div class="app-layout">
      <Sidebar
        :isCollapsed="rail"
        :isDark="isDark"
        :accentColor="accentColor"
        :menuItems="menuItems"
        @toggle-sidebar="toggleRail"
      />
      <v-main class="main-content">
        <Nuxt />
      </v-main>
    </div>
  </v-app>
</template>

<script>
import Sidebar from '@/components/Sidebar/Sidebar.vue'

export default {
  components: { Sidebar },
  data() {
    return {
      rail: false,
      isMobile: false,
      accentColor: '#FFD166',
      menuItems: [
        { title: 'Торговые точки', icon: 'mdi-store-outline', to: '/points' },
        { title: 'Кофемашины', icon: 'mdi-coffee-maker-outline', to: '/machines' },
        { title: 'Партнеры', icon: 'mdi-handshake-outline', to: '/partners' },
        { title: 'Сотрудники', icon: 'mdi-account-group-outline', to: '/employees' },
        { title: 'Напитки', icon: 'mdi-cup-outline', to: '/drinks' },
        { title: 'Абонементы', icon: 'mdi-ticket-outline', to: '/subscriptions' },
        { title: 'Активные абонементы', icon: 'mdi-ticket-confirmation-outline', to: '/active-subscriptions' },
        { title: 'Пользователи', icon: 'mdi-account-multiple', to: '/users' }
      ]
    }
  },
  computed: {
    isDark() {
      return this.$vuetify.theme.dark
    }
  },
  mounted() {
    if (process.client) {
      this.checkMobile()
      window.addEventListener('resize', this.checkMobile)
    }
  },
  beforeDestroy() {
    if (process.client) {
      window.removeEventListener('resize', this.checkMobile)
    }
  },
  methods: {
    checkMobile() {
      const newIsMobile = window.innerWidth < 768
      if (newIsMobile !== this.isMobile) {
        this.isMobile = newIsMobile
        if (this.isMobile) {
          this.rail = true  
        } else {
        }
      }
    },
    toggleRail() {
      if (!this.isMobile) {
        this.rail = !this.rail
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import '~/layouts/_default.scss';
</style>