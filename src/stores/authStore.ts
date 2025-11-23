import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User } from '@/types/User'

const TOKEN_STORAGE_KEY = 'authToken'

export const useAuthStore = defineStore('auth', () => {
    const token = ref<string | null>(null)
    const user = ref<User | null>(null)

    const initializeAuth = () => {
        const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY)
        if (storedToken) {
            token.value = storedToken
            user.value = {
                id: 1,
                username: 'test_user',
                role: 'user',
            }
        }
    }

    const login = (login: string, password: string): boolean => {
        if (login === 'user@test.com' && password === 'password123') {
            const newToken = 'valid-jwt-token-12345'
            token.value = newToken
            user.value = {
                id: 1,
                username: login,
                role: 'user',
            }
            localStorage.setItem(TOKEN_STORAGE_KEY, newToken)
            return true
        }
        return false
    }

    const logout = () => {
        token.value = null
        user.value = null
        localStorage.removeItem(TOKEN_STORAGE_KEY)
    }

    initializeAuth()

    return {
        token,
        user,
        isAuthenticated: ref(!!token.value),
        login,
        logout,
    }
})