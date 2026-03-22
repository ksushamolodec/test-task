<template>
  <v-navigation-drawer
    v-model="drawer"
    permanent
    :width="drawerWidth"
    class="sidebar"
    :class="{
      'sidebar--dark': isDark,
      'sidebar--light': !isDark,
      'sidebar--collapsed': isCollapsed
    }"
  >
    <template #prepend>
      <div class="sidebar__user-section">
        <div class="sidebar__user-header">
          <v-icon 
            :color="accentColor" 
            size="40" 
            class="sidebar__user-icon"
            :class="{ 'sidebar__user-icon--clickable': isCollapsed }"
            @click="isCollapsed && $emit('toggle-sidebar')"
          >
            mdi-account
          </v-icon>
          <span v-if="!isCollapsed" class="sidebar__user-name">Михаил Макеев</span>
          <v-btn
            v-if="!isCollapsed"
            variant="text"
            @click="$emit('toggle-sidebar')"
            size="small"
            :color="accentColor"
            class="sidebar__collapse-btn"
            icon
          >
            <v-icon>mdi-chevron-left</v-icon>
          </v-btn>
        </div>
        <v-divider></v-divider>
      </div>
    </template>

    <v-list class="sidebar__menu-list">
      <v-list-item
        v-for="item in menuItems"
        :key="item.title"
        :to="item.to"
        :active="$route.path === item.to"
        class="sidebar__menu-item"
        :ripple="false"
        density="comfortable"
      >
        <v-list-item-icon class="sidebar__menu-icon">
          <v-icon
            :color="$route.path === item.to ? accentColor : (isDark ? '#FFFFFF' : '#757575')"
          >
            {{ item.icon }}
          </v-icon>
        </v-list-item-icon>

        <v-list-item-content v-if="!isCollapsed" class="sidebar__menu-content">
          <v-list-item-title 
            class="sidebar__menu-title"
            :class="{ 'sidebar__menu-title--active': $route.path === item.to }"
          >
            {{ item.title }}
          </v-list-item-title>
        </v-list-item-content>

        <v-tooltip v-if="isCollapsed" activator="parent" location="right">
          {{ item.title }}
        </v-tooltip>
      </v-list-item>
    </v-list>

    <template #append>
      <div class="sidebar__footer">
        <v-divider></v-divider>
        <div class="sidebar__theme-wrapper">
          <ThemeToggle :isCollapsed="isCollapsed" :accentColor="accentColor" />
        </div>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script>
import ThemeToggle from '~/components/ThemeToggle/ThemeToggle.vue'

export default {
  name: 'Sidebar',
  components: { ThemeToggle },
  props: {
    isCollapsed: {
      type: Boolean,
      required: true
    },
    isDark: {
      type: Boolean,
      required: true
    },
    accentColor: {
      type: String,
      default: '#FFD166'
    },
    menuItems: {
      type: Array,
      required: true
    },
    width: {
      type: Number,
      default: 260
    },
    collapsedWidth: {
      type: Number,
      default: 72
    }
  },
  data() {
    return {
      drawer: true
    }
  },
  computed: {
    drawerWidth() {
      return this.isCollapsed ? this.collapsedWidth : this.width
    }
  }
}
</script>

<style src="./Sidebar.scss" lang="scss"></style>