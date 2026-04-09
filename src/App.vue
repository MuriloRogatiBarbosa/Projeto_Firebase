<script setup>
import { computed } from 'vue'
import { useAuthStore } from './stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const userEmail = computed(() => authStore.user?.email || '')

async function fazerLogout() {
  await authStore.logout()
  router.push('/')
}
</script>

<template>
  <div class="layout">
    <!-- ========== NAVBAR ========== -->
    <header class="navbar">
      <div class="navbar-brand">
        <i class="fa-solid fa-ticket"></i>
        <span>Show</span>
      </div>

      <nav class="navbar-links">
        <router-link to="/"><i class="fa-solid fa-house"></i> Início</router-link>
        <router-link to="/shows"><i class="fa-solid fa-music"></i> Shows</router-link>

        <template v-if="authStore.user">
          <router-link to="/meus-ingressos">
            <i class="fa-solid fa-ticket"></i> Meus Ingressos
          </router-link>
          <router-link to="/admin">
            <i class="fa-solid fa-sliders"></i> Admin
          </router-link>
          <button class="btn-logout" @click="fazerLogout">
            <i class="fa-solid fa-right-from-bracket"></i> Sair
          </button>
          <span class="user-badge">
            <i class="fa-solid fa-circle-user"></i> {{ userEmail }}
          </span>
        </template>

        <template v-else>
          <router-link to="/login" class="btn-login">
            <i class="fa-solid fa-right-to-bracket"></i> Entrar
          </router-link>
        </template>
      </nav>
    </header>

    <!-- ========== CONTEÚDO ========== -->
    <main class="main-content">
      <router-view></router-view>
    </main>

    <!-- ========== FOOTER ========== -->
    <footer class="footer">
      <p><i class="fa-solid fa-ticket"></i> Show &copy; 2025</p>
    </footer>
  </div>
</template>
