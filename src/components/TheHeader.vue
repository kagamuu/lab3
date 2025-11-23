<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const { isAuthenticated, user, logout } = useAuth()
const router = useRouter()

const handleLogout = () => {
  logout()
  router.push({ name: 'auth' })
}
</script>

<template>
  <nav class="header-nav">
    <div class="nav-links">

      <template v-if="!isAuthenticated">
        <router-link :to="{ name: 'auth' }">Вхід</router-link>
      </template>

      <template v-if="isAuthenticated">
        <router-link :to="{ name: 'ordersList' }">Замовлення</router-link>
      </template>

      <span class="divider" v-if="isAuthenticated">|</span>
      <router-link :to="{ name: 'notFound' }">404</router-link>
      <span class="divider">|</span>
      <router-link to="/reports/users" class="test-link">Тест 404</router-link>
    </div>

    <div class="user-status">
      <template v-if="isAuthenticated">
        <span>Вітаємо, **{{ user?.username }}**!</span>
        <button @click="handleLogout" class="btn-danger">Вийти</button>
      </template>
      <template v-else>
        <span class="status-unauth">Не авторизовано</span>
      </template>
    </div>
  </nav>
  <hr class="nav-divider" />
</template>

<style scoped>
.header-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  margin-bottom: 15px;
}
.nav-links a {
  margin-right: 15px;
  font-weight: 500;
}
.divider {
  margin: 0 5px;
  color: #ccc;
}
.user-status {
  display: flex;
  gap: 15px;
  align-items: center;
}
.status-unauth {
  color: var(--secondary-color);
}
.nav-divider {
  border: 0;
  border-top: 1px solid var(--border-color);
  margin-top: 0;
  margin-bottom: 20px;
}
.test-link {
  font-size: 0.9em;
  color: orange;
}
.btn-danger {
  background-color: #dc3545; /* Червоний */
  color: white;
  border: none;
  padding: 8px 12px;
  cursor: pointer;
  border-radius: 4px;
}
.btn-danger:hover {
  background-color: #c82333;
}
</style>