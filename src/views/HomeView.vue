<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../stores/authStore'

const authStore = useAuthStore()
const nomeUsuario = computed(() => authStore.user?.email?.split('@')[0] || null)
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-content">
        <h1>
          <i class="fa-solid fa-music"></i>
          Os melhores shows,<br />
          <span class="highlight">a um clique de distância.</span>
        </h1>
        <p class="hero-sub">
          Compre ingressos de forma rapida.<br />
          Escolha seu show favorito e garanta sua vaga!
        </p>

        <div class="hero-actions">
          <router-link to="/shows" class="btn btn-primary">
            <i class="fa-solid fa-ticket"></i> Ver Shows Disponíveis
          </router-link>
          <router-link v-if="!authStore.user" to="/login" class="btn btn-secondary">
            <i class="fa-solid fa-right-to-bracket"></i> Entrar na Conta
          </router-link>
          <router-link v-else to="/meus-ingressos" class="btn btn-secondary">
            <i class="fa-solid fa-star"></i> Meus Ingressos
          </router-link>
        </div>
      </div>

      <div class="hero-emoji">🎸</div>
    </section>

    <!-- Boas vindas ao usuário logado -->
    <section v-if="authStore.user" class="card welcome-card">
      <i class="fa-solid fa-circle-check success-icon"></i>
      <h2>Olá, <strong>{{ nomeUsuario }}</strong>! 👋</h2>
      <p>Você está logado e pode comprar ingressos agora.</p>
      <router-link to="/shows" class="btn btn-primary">
        <i class="fa-solid fa-arrow-right"></i> Ir para Shows
      </router-link>
    </section>

    <!-- Cards informativos -->
    <section class="features">
      <div class="feature-card">
        <i class="fa-solid fa-shield-halved"></i>
        <h3>Compra Segura</h3>
        <p>Seus dados protegidos com autenticação Firebase.</p>
      </div>
      <div class="feature-card">
        <i class="fa-solid fa-bolt"></i>
        <h3>Confirmação na Hora</h3>
        <p>Ingressos registrados em tempo real no banco de dados.</p>
      </div>
      <div class="feature-card">
        <i class="fa-solid fa-users"></i>
        <h3>Vagas Limitadas</h3>
        <p>O sistema controla automaticamente as vagas disponíveis.</p>
      </div>
    </section>
  </div>
</template>
