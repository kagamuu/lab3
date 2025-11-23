<script setup lang="ts">
import { useAuth } from '@/composables/useAuth'

const { isAuthenticated } = useAuth()
</script>

<template>
  <div class="not-found-view">
    <h2>Помилка 404: Сторінка не знайдена (NotFound)</h2>
    <p>URL, який Ви ввели, не існує.</p>

    <div v-if="isAuthenticated">
      <router-link :to="{ name: 'ordersList' }">Перейти до Списку Замовлень</router-link>
    </div>
    <div v-else>
      <router-link :to="{ name: 'auth' }">Перейти на Сторінку Входу</router-link>
    </div>
  </div>
</template>