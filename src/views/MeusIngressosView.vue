<script setup>
// MeusIngressosView — exibe os ingressos comprados pelo usuário logado
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { useTicketStore } from '../stores/ticketStore'
import { useAuthStore } from '../stores/authStore'

const ticketStore = useTicketStore()
const authStore = useAuthStore()

onMounted(() => {
  ticketStore.ouvirMeusIngressos()
})

onBeforeUnmount(() => {
  if (ticketStore._unsubIngressos) ticketStore._unsubIngressos()
})

const totalGasto = computed(() =>
  ticketStore.totalGasto.toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL'
  })
)

function formatarData(data) {
  if (!data) return '—'
  // Firestore Timestamp → JS Date
  const d = data?.toDate ? data.toDate() : new Date(data)
  return d.toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'long', year: 'numeric'
  })
}

function formatarPreco(preco) {
  return Number(preco).toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL'
  })
}
</script>

<template>
  <div class="meus-ingressos-page">
    <div class="page-header">
      <h1><i class="fa-solid fa-ticket"></i> Meus Ingressos</h1>
      <p class="muted">Confira todos os seus ingressos comprados.</p>
    </div>

    <!-- Resumo -->
    <div v-if="ticketStore.meusIngressos.length" class="resumo-card">
      <div class="resumo-item">
        <i class="fa-solid fa-ticket"></i>
        <div>
          <strong>{{ ticketStore.meusIngressos.length }}</strong>
          <span>compra(s) realizadas</span>
        </div>
      </div>
      <div class="resumo-item">
        <i class="fa-solid fa-wallet"></i>
        <div>
          <strong>{{ totalGasto }}</strong>
          <span>total investido</span>
        </div>
      </div>
      <div class="resumo-item">
        <i class="fa-solid fa-circle-user"></i>
        <div>
          <strong>{{ authStore.user?.email }}</strong>
          <span>conta logada</span>
        </div>
      </div>
    </div>

    <!-- Sem ingressos -->
    <div v-if="!ticketStore.meusIngressos.length" class="empty-state">
      <i class="fa-solid fa-ticket"></i>
      <p>Você ainda não comprou nenhum ingresso.</p>
      <router-link to="/shows" class="btn btn-primary">
        <i class="fa-solid fa-music"></i> Ver Shows Disponíveis
      </router-link>
    </div>

    <!-- Lista de ingressos -->
    <div class="ingressos-lista">
      <div
        v-for="ingresso in ticketStore.meusIngressos"
        :key="ingresso.id"
        class="ingresso-card"
      >
        <div class="ingresso-left">
          <div class="ingresso-icon"><i class="fa-solid fa-ticket"></i></div>
        </div>

        <div class="ingresso-info">
          <h3>{{ ingresso.showNome }}</h3>
          <p><i class="fa-solid fa-calendar-days"></i> {{ ingresso.showData }}</p>
          <p><i class="fa-solid fa-location-dot"></i> {{ ingresso.showLocal }}</p>
          <p class="ingresso-meta">
            <span>{{ ingresso.quantidade }} ingresso(s)</span>
            <span class="dot">·</span>
            <span>Comprado em {{ formatarData(ingresso.compradoEm) }}</span>
          </p>
        </div>

        <div class="ingresso-preco">
          <strong>{{ formatarPreco(ingresso.totalPago) }}</strong>
          <span class="muted">total pago</span>
        </div>
      </div>
    </div>
  </div>
</template>
