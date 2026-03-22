<template>
  <div class="users-page">
    <UsersList :accent-color="accentColor" />
  </div>
</template>

<script>
import UsersList from '@/components/UsersList/UsersList.vue'

export default {
  name: 'UsersPage',
  components: { UsersList },
  data() {
    return {
      accentColor: '#FFD166'
    }
  }
}
</script>