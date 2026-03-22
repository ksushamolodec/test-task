<template>
  <div class="search">
    <span class="search__icon">
      <v-icon size="20">mdi-magnify</v-icon>
    </span>
    <input
      type="text"
      v-model="localQuery"
      :placeholder="placeholder"
      class="search__input"
      @input="onInput"
    />
  </div>
</template>

<script>
import { debounce } from 'lodash'

export default {
  name: 'Search',
  props: {
    placeholder: {
      type: String,
      default: 'Поиск по телефону'
    },
    accentColor: {
      type: String,
      default: '#FFD166'
    }
  },
  data() {
    return {
      localQuery: ''
    }
  },
  created() {
    this.debouncedEmit = debounce(this.emitSearch, 300)
  },
  methods: {
    onInput() {
      this.debouncedEmit()
    },
    emitSearch() {
      this.$emit('search', this.localQuery)
    }
  }
}
</script>

<style src="./Search.scss" lang="scss"></style>