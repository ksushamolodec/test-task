<template>
  <div class="city-filter">
    <div class="city-filter__field" :class="{ 'city-filter__field--focused': focused }">
      <div class="city-filter__chips" v-if="selected.length">
        <div
          v-for="cityId in selected"
          :key="cityId"
          class="city-filter__chip"
        >
          {{ getCityTitle(cityId) }}
          <span class="city-filter__chip-remove" @click="removeCity(cityId)">×</span>
        </div>
      </div>
      <div class="city-filter__placeholder" v-else>
        {{ placeholder }}
      </div>
      <span class="city-filter__arrow" @click="toggleSelect">
        <v-icon size="20">mdi-chevron-down</v-icon>
      </span>
    </div>

    <div class="city-filter__dropdown" v-if="dropdownVisible && cities && cities.length">
      <div
        v-for="city in cities"
        :key="city.id"
        class="city-filter__option"
        :class="{ 'city-filter__option--selected': selected.includes(city.id) }"
        @click="toggleCity(city.id)"
      >
        {{ city.title }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CityFilter',
  props: {
    cities: {
      type: Array,
      required: true
    },
    placeholder: {
      type: String,
      default: 'Фильтр по городам'
    },
    accentColor: {
      type: String,
      default: '#FFD166'
    }
  },
  data() {
    return {
      selected: [],
      dropdownVisible: false,
      focused: false
    }
  },
  watch: {
    cities: {
      handler(val) {
        if (!val) return
        if (this.selected.length) {
          const existingIds = val.map(c => c.id)
          this.selected = this.selected.filter(id => existingIds.includes(id))
        }
      },
      deep: true
    }
  },
  methods: {
    getCityTitle(cityId) {
      if (!this.cities) return ''
      const city = this.cities.find(c => c.id === cityId)
      return city ? city.title : ''
    },
    toggleCity(cityId) {
      if (this.selected.includes(cityId)) {
        this.selected = this.selected.filter(id => id !== cityId)
      } else {
        this.selected.push(cityId)
      }
      this.$emit('filter', this.selected)
    },
    removeCity(cityId) {
      this.selected = this.selected.filter(id => id !== cityId)
      this.$emit('filter', this.selected)
    },
    toggleSelect() {
      this.dropdownVisible = !this.dropdownVisible
      this.focused = this.dropdownVisible
    },
    closeDropdown(e) {
      if (this.$el && !this.$el.contains(e.target)) {
        this.dropdownVisible = false
        this.focused = false
      }
    }
  },
  mounted() {
    if (process.client) {
      document.addEventListener('click', this.closeDropdown)
    }
  },
  beforeDestroy() {
    if (process.client) {
      document.removeEventListener('click', this.closeDropdown)
    }
  }
}
</script>

<style src="./CityFilter.scss" lang="scss"></style>