<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import AuthForm from '@/components/AuthForm.vue'
import { ref } from 'vue'

const { login } = useAuth()
const router = useRouter()
const authFormRef = ref<InstanceType<typeof AuthForm> | null>(null)

const handleLoginSubmit = (email: string, password: string) => {
  if (login(email, password)) {
    router.push({ name: 'ordersList' })
  } else {
    authFormRef.value?.setExternalError('Невірний логін або пароль.')
  }
}
</script>

<template>
  <div class="auth-view">
    <h2>🚪 Сторінка Входу (Auth)</h2>
    <AuthForm @submit-login="handleLoginSubmit" ref="authFormRef" />
  </div>
</template>