<template>
  <div class="header">
    <div class="header__container">
      <Search :accent-color="accentColor" @search="onSearch" />
      <CityFilter :cities="cities || []" :accent-color="accentColor" @filter="onFilter" /> 
    </div>
  </div>
</template>

<script>
import Search from './Search/Search.vue'
import CityFilter from './CityFilter/CityFilter.vue'

export default {
  name: 'Header',
  components: { Search, CityFilter },
  props: {
    accentColor: String,
    cities: Array
  },
  methods: {
    onSearch(query) {
      this.$emit('search', query)
    },
    onFilter(cities) {
      this.$emit('filter', cities)
    }
  }
}
</script>

<style src="./Header.scss" lang="scss"></style>