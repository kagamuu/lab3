<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const orderId = route.params.id
</script>

<template>
  <div class="order-view">
    <h2>Деталі Замовлення (OrderView)</h2>
    <h3>ID: **{{ orderId }}**</h3>
    <p>Цей маршрут захищений і має навігаційний гард валідації ID.</p>
    <router-link :to="{ name: 'ordersList' }">← Повернутися до списку замовлень</router-link>
  </div>
</template>