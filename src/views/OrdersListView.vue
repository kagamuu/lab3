<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import ErrorMessage from '@/components/ErrorMessage.vue'

const route = useRoute()

const errorMessage = computed<string | undefined>(() => {
  return route.query.error as string | undefined
})
</script>

<template>
  <div class="orders-list-view">
    <h2>Усі Замовлення (OrdersList)</h2>
    <p>Цей маршрут захищений і доступний лише авторизованим користувачам.</p>

    <ErrorMessage v-if="errorMessage" :message="errorMessage" />

    <ul>
      <li><router-link to="/order/101">Замовлення #101 (Валідне)</router-link></li>
      <li><router-link to="/order/102">Замовлення #102 (Валідне)</router-link></li>
      <li><router-link to="/order/abc">Замовлення #abc (Невалідне ID)</router-link></li>
      <li><router-link to="/order/99">Замовлення #99 (ID &lt; 100)</router-link></li>
      <li><router-link to="/order/">Замовлення без ID</router-link></li>
    </ul>
  </div>
</template>