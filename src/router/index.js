// ============================================================================
// ARQUIVO: router/index.js
//
// Define as rotas da aplicação ShowTickets.
// Rotas marcadas com meta.requiresAuth só são acessíveis por usuários logados.
// ============================================================================

import { createRouter, createWebHashHistory } from 'vue-router'
import { auth } from '../firebase/config'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import ShowsView from '../views/ShowsView.vue'
import MeusIngressosView from '../views/MeusIngressosView.vue'
import AdminView from '../views/AdminView.vue'

const routes = [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/login',
    component: LoginView
  },
  {
    path: '/shows',
    component: ShowsView
    // Qualquer um pode ver os shows; a compra exige login (feita internamente)
  },
  {
    path: '/meus-ingressos',
    component: MeusIngressosView,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    component: AdminView,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// Guard global: protege rotas que exigem autenticação
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const isAuthenticated = auth.currentUser

  if (requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router
