<template>
  <div class="theme-toggle">
    <div class="theme-toggle__container" :class="{ 'theme-toggle--raised': !isCollapsed }">
      <v-switch
        v-model="isDark"
        :color="accentColor"
        hide-details
        density="compact"
        inset
        class="theme-toggle__switch"
      ></v-switch>
      <span v-if="!isCollapsed" class="theme-toggle__text">Сменить тему</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ThemeToggle',
  props: {
    isCollapsed: {
      type: Boolean,
      required: true
    },
    accentColor: {
      type: String,
      default: '#FFD166'
    }
  },
  computed: {
    isDark: {
      get() {
        return this.$vuetify.theme.dark
      },
      set(value) {
        this.$vuetify.theme.dark = value
      }
    }
  }
}
</script>

<style src="./ThemeToggle.scss" lang="scss"></style>