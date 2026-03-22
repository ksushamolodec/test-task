<template>
  <div class="pagination">
    <div v-if="totalItems > 0" class="pagination__info">
      Показано {{ start }} – {{ end }} из {{ totalItems }}
    </div>
    <v-pagination
      v-if="totalItems > 0"
      v-model="currentPage"
      :length="totalPages"
      :total-visible="7"
      :color="accentColor"
      @input="onPageChange"
    />
  </div>
</template>

<script>
export default {
  name: 'Pagination',
  props: {
    value: { type: Number, default: 1 },
    totalItems: { type: Number, required: true },
    pageSize: { type: Number, default: 50 },
    accentColor: { type: String, default: '#FFD166' }
  },
  computed: {
    currentPage: {
      get() { return this.value },
      set(val) { this.$emit('input', val) }
    },
    totalPages() {
      return this.totalItems ? Math.ceil(this.totalItems / this.pageSize) : 1
    },
    start() { return (this.currentPage - 1) * this.pageSize + 1 },
    end() { return Math.min(this.currentPage * this.pageSize, this.totalItems) }
  },
  methods: {
    onPageChange(page) {
      this.$emit('page-change', page)
    }
  }
}
</script>

<style src="./Pagination.scss" lang="scss"></style>

