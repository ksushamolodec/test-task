<template>
  <div class="users-list">
    <div class="users-list__header">
      <Header 
        :accent-color="accentColor"
        :cities="cities"
        @search="handleSearch"
        @filter="handleFilter"
      />
    </div>

    <div class="users-list__content">
      <template v-if="loading">
        <SkeletonCard v-for="n in pageSize" :key="n" />
      </template>
      <template v-else-if="!filteredUsers || filteredUsers.length === 0">
        <v-alert type="info" variant="tonal">Пользователи не найдены</v-alert>
      </template>
      <template v-else>
        <UserCard
          v-for="user in paginatedUsers"
          :key="user.id"
          :user="user"
          :accent-color="accentColor"
        />
      </template>
    </div>

    <div class="users-list__pagination">
      <Pagination
        v-model="currentPage"
        :total-items="filteredUsers ? filteredUsers.length : 0"
        :page-size="pageSize"
        :accent-color="accentColor"
        @page-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script>
import { debounce } from 'lodash'
import Header from '@/components/Header/Header.vue'
import UserCard from '@/components/UserCard/UserCard.vue'
import SkeletonCard from '@/components/SkeletonCard/SkeletonCard.vue'
import Pagination from '@/components/Footer/Pagination/Pagination.vue'

export default {
  name: 'UsersList',
  components: { Header, UserCard, SkeletonCard, Pagination },
  props: {
    accentColor: { type: String, default: '#FFD166' }
  },
  data() {
    return {
      loading: true,
      allUsers: [],
      filteredUsers: [],
      cities: [],
      searchQuery: '',
      selectedCities: [],
      currentPage: 1,
      pageSize: 50
    }
  },
  computed: {
    paginatedUsers() {
      if (!this.filteredUsers || !Array.isArray(this.filteredUsers)) return []
      const start = (this.currentPage - 1) * this.pageSize
      return this.filteredUsers.slice(start, start + this.pageSize)
    }
  },
  watch: {
    searchQuery() { this.debouncedFilter() },
    selectedCities() { this.debouncedFilter() }
  },
  created() { this.setupDebounce() },
  async mounted() { await this.loadUsers() },
  methods: {
    async loadUsers() {
      this.loading = true
      try {
        const allUsers = []
        let offset = 0
        const limit = 500
        while (offset < 8000) {
          const response = await this.$api.users.list({ offset, limit })
          allUsers.push(...response.items)
          offset += limit
        }
        this.allUsers = allUsers
        this.filteredUsers = [...allUsers]

        const citiesMap = new Map()
        allUsers.forEach(user => {
          if (user.city?.id && !citiesMap.has(user.city.id)) {
            citiesMap.set(user.city.id, { id: user.city.id, title: user.city.title })
          }
        })
        this.cities = Array.from(citiesMap.values())
      } catch (error) {
        console.error('Ошибка загрузки:', error)
      } finally {
        this.loading = false
      }
    },
    setupDebounce() {
      this.debouncedFilter = debounce(() => { this.applyFilters() }, 300)
    },
    applyFilters() {
      let filtered = [...this.allUsers]
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase()
        filtered = filtered.filter(u => u.name.toLowerCase().includes(q) || u.phone.includes(q))
      }
      if (this.selectedCities.length) {
        filtered = filtered.filter(u => this.selectedCities.includes(u.city.id))
      }
      this.filteredUsers = filtered
      this.currentPage = 1
    },
    handleSearch(query) { this.searchQuery = query },
    handleFilter(cities) { this.selectedCities = cities },
    handlePageChange(page) { this.currentPage = page }
  }
}
</script>

<style src="./UsersList.scss" lang="scss"></style>
