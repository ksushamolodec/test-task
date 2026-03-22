<template>
  <v-sheet class="skeleton-card">
    <div class="skeleton-card__container">
      <v-skeleton-loader type="avatar" class="skeleton-card__avatar" />
      <div class="skeleton-card__content">
        <v-skeleton-loader type="list-item-three-line" />
      </div>
    </div>
  </v-sheet>
</template>

<script>
export default {
  name: 'SkeletonCard'
}
</script>

<style src="./SkeletonCard.scss" lang="scss"></style>