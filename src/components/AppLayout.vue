<script setup lang="ts">
import TheHeader from './TheHeader.vue';
</script>

<template>
  <div class="app-layout">
    <TheHeader />

    <main class="layout-content">
      <slot></slot>
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
.layout-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  min-height: 70vh;
}
</style>