// ============================================================================
// ARQUIVO: stores/authStore.js
//
// Store global de autenticação usando Pinia.
// Armazena o usuário logado e expõe ações de login/logout.
// ============================================================================

import { defineStore } from 'pinia'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase/config'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    // Usuário autenticado (objeto Firebase) ou null
    user: null,
    // true quando o Firebase já verificou o estado de autenticação
    authIsReady: false
  }),

  actions: {
    setUser(user) {
      this.user = user
    },

    setAuthReady() {
      this.authIsReady = true
    },

    async logout() {
      await signOut(auth)
      this.user = null
    }
  }
})
