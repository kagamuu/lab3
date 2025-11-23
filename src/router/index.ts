import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/auth',
            name: 'auth',
            component: () => import('@/views/AuthView.vue'),
        },
        {
            path: '/orders',
            name: 'ordersList',
            component: () => import('@/views/OrdersListView.vue'),
            meta: { requiresAuth: true },
        },
        {
            path: '/order/:id',
            name: 'orderView',
            component: () => import('@/views/OrderView.vue'),
            meta: { requiresAuth: true }, // Позначаємо як захищений
        },
        {
            path: '/not-found',
            name: 'notFound',
            component: () => import('@/views/NotFoundView.vue'),
        },
        {
            path: '/:catchAll(.*)',
            redirect: '/not-found',
        },
    ],
})

router.beforeEach((to) => {
    const authStore = useAuthStore()

    if (to.meta.requiresAuth && !authStore.token) {
        return { name: 'auth' }
    }

    if (to.name === 'auth' && authStore.token) {
        return { name: 'ordersList' }
    }
})

router.beforeEach((to, from, next) => {
    if (to.name === 'orderView') {
        const id = to.params.id as string

        if (!id) {
            return next({ name: 'orderView', params: { id: '101' } })
        }

        const idNumber = parseInt(id)
        const isInvalid = isNaN(idNumber) || idNumber < 100

        if (isInvalid) {
            return next({
                name: 'ordersList',
                query: { error: `Invalid order ID: ${id}. ID must be numeric and >= 100.` },
            })
        }

        return next()
    }

    next()
})

export default router