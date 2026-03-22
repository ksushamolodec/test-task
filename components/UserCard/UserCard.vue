<template>
  <v-card class="user-card" variant="outlined">
    <div class="user-card__container">
      <v-avatar :color="accentColor" size="48" class="user-card__avatar">
        <span class="white--text text-h6">{{ userInitials }}</span>
      </v-avatar>

      <div class="user-card__info">
        <div class="user-card__name-row">
          <span class="user-card__name">{{ user.name }}</span>
          <span class="user-card__phone">{{ user.phone }}</span>
          
        </div>
        
        <div class="user-card__row">
          <span 
            class="user-card__value user-card__city" 
            @click="goToCity(user.city.id)"
          >
            {{ user.city.title }}
          </span>
        </div>

        <div class="user-card__last-visit">
          Последний визит: {{ formatDate(user.lastVisit) }}
        </div>
      </div>

      <div class="user-card__stats">
        <div class="user-card__stat">
          <span class="user-card__label">Баланс</span>
          <span class="user-card__value">{{ formatMoney(user.balance) }} ₽</span>
        </div>
        <div class="user-card__stat">
          <span class="user-card__label">Накоплено</span>
          <span class="user-card__value">{{ formatMoney(user.saveTotal) }} ₽</span>
        </div>
        <div class="user-card__stat">
          <span class="user-card__label">Потрачено</span>
          <span class="user-card__value">{{ formatMoney(user.spendTotal) }} ₽</span>
        </div>
      </div>

      <v-btn
        :to="`/users/${user.id}`"
        icon
        :color="accentColor"
        variant="text"
        class="user-card__button"
      >
        <v-icon>mdi-arrow-right</v-icon>
      </v-btn>
    </div>
  </v-card>
</template>

<script>
export default {
  name: 'UserCard',
  props: {
    user: {
      type: Object,
      required: true
    },
    accentColor: {
      type: String,
      default: '#FFD166'
    }
  },
  computed: {
    userInitials() {
      return this.user.name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    }
  },
  methods: {
    formatMoney(value) {
      return (value || 0).toFixed(2)
    },
    formatDate(timestamp) {
      if (!timestamp) return '—'
      const date = new Date(timestamp)
      return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      })
    }
  }
}
</script>

<style src="./UserCard.scss" lang="scss"></style>