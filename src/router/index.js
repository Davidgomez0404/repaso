import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { auth } from '@/firebase'
import { onAuthStateChanged } from 'firebase/auth'

const routes = [
  { path: '/', component: () => import('@/views/Home.vue'), meta: { requiresAuth: true } },
  { path: '/register', component: () => import('@/views/Register.vue') },
  { path: '/login', component: () => import('@/views/Login.vue') },
  { path: '/profile', component: () => import('@/views/Profile.vue'), meta: { requiresAuth: true } }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  if (!to.meta.requiresAuth) return next()

  // Esperamos a Firebase antes de decidir
  onAuthStateChanged(auth, (user) => {
    if (user && user.emailVerified) {
      authStore.user = user
      authStore.isAuthenticated = true
      next()
    } else {
      authStore.user = null
      authStore.isAuthenticated = false
      next('/login')
    }
  })
})

export default router
