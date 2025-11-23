<script setup lang="ts">
import { ref, defineEmits } from 'vue'

const email = ref('')
const password = ref('')
const error = ref('')

const emit = defineEmits(['submit-login'])

const handleSubmit = () => {
  if (!email.value || !password.value) {
    error.value = 'Будь ласка, введіть логін та пароль.'
    return
  }
  emit('submit-login', email.value, password.value)
}

const setExternalError = (message: string) => {
  error.value = message
}

defineExpose({
  setExternalError
})
</script>

<template>
  <form @submit.prevent="handleSubmit" class="auth-form-card">
    <h3>Вхід до системи керування замовленнями</h3>
    <div class="form-group">
      <label for="email">Логін (Email):</label>
      <input type="email" id="email" v-model="email" required placeholder="user@test.com" />
    </div>
    <div class="form-group">
      <label for="password">Пароль:</label>
      <input type="password" id="password" v-model="password" required placeholder="password123" />
    </div>
    <button type="submit" class="btn-primary">Увійти</button>
    <p v-if="error" class="error-message">{{ error }}</p>
    <p class="hint">Тестові облікові дані: user@test.com / password123</p>
  </form>
</template>

<style scoped>
.auth-form-card {
  padding: 30px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  max-width: 450px;
  margin: 40px auto; /* Додаємо відступи */
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
  background-color: var(--card-bg);
}
.form-group {
  margin-bottom: 20px;
}
label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #495057;
}
input {
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}
input:focus {
  border-color: var(--primary-color);
  outline: none;
}
.error-message {
  color: var(--error-text);
  background-color: var(--error-bg);
  padding: 10px;
  border-radius: 4px;
  margin-top: 15px;
}
.hint {
  font-size: 0.85em;
  color: var(--secondary-color);
  margin-top: 20px;
}
</style>