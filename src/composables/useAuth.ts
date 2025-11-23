import { useAuthStore } from '@/stores/authStore'
import { computed } from 'vue'

export const useAuth = () => {
    const authStore = useAuthStore()

    const isAuthenticated = computed(() => !!authStore.token)
    const user = computed(() => authStore.user)

    return {
        isAuthenticated,
        user,
        login: authStore.login,
        logout: authStore.logout,
    }
}