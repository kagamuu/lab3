<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>

<template>
  <div class="error-box">
    **Помилка Валідації:** {{ message }}
  </div>
</template>

<style scoped>
.error-box {
  background-color: #ffebee;
  color: #c62828;
  border: 1px solid #e57373;
  padding: 10px;
  margin: 15px 0;
  border-radius: 4px;
}
</style>