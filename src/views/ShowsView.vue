<script setup>
// ShowsView — lista todos os shows disponíveis e permite comprar ingressos
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useTicketStore } from '../stores/ticketStore'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const ticketStore = useTicketStore()
const authStore = useAuthStore()
const router = useRouter()

// Quantidade selecionada por show: { [showId]: Number }
const quantidades = ref({})
// Mensagem de sucesso por show
const sucesso = ref({})

// Inicia listener de shows ao montar o componente
onMounted(() => {
  ticketStore.ouvirShows()
})

// Cancela listener ao sair da tela
onBeforeUnmount(() => {
  if (ticketStore._unsubShows) ticketStore._unsubShows()
})

function getQtd(showId) {
  return quantidades.value[showId] || 1
}

function setQtd(showId, val) {
  quantidades.value[showId] = Math.max(1, Number(val))
}

async function comprar(show) {
  if (!authStore.user) {
    router.push('/login')
    return
  }

  const qtd = getQtd(show.id)
  const ok = await ticketStore.comprarIngresso(show, qtd)
  if (ok) {
    sucesso.value[show.id] = true
    quantidades.value[show.id] = 1
    setTimeout(() => { sucesso.value[show.id] = false }, 3000)
  }
}

function formatarData(data) {
  if (!data) return '—'
  return new Date(data).toLocaleDateString('pt-BR', {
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
  <div class="shows-page">
    <div class="page-header">
      <h1><i class="fa-solid fa-music"></i> Shows Disponíveis</h1>
      <p class="muted">Escolha seu show e garanta seu ingresso agora!</p>
    </div>

    <!-- Erro global da store -->
    <p v-if="ticketStore.erro" class="error">
      <i class="fa-solid fa-triangle-exclamation"></i> {{ ticketStore.erro }}
    </p>

    <!-- Sem shows cadastrados -->
    <div v-if="!ticketStore.shows.length" class="empty-state">
      <i class="fa-solid fa-calendar-xmark"></i>
      <p>Nenhum show disponível no momento.</p>
      <p class="muted">Volte em breve ou fale com o administrador.</p>
    </div>

    <!-- Grade de shows -->
    <div class="shows-grid">
      <article
        v-for="show in ticketStore.shows"
        :key="show.id"
        class="show-card"
        :class="{ 'sold-out': show.vagasDisponiveis <= 0 }"
      >
        <!-- Badge esgotado -->
        <div v-if="show.vagasDisponiveis <= 0" class="badge-soldout">
          Esgotado
        </div>

        <!-- Cabeçalho do card -->
        <div class="show-card-header">
          <span class="show-genre">{{ show.genero || 'Show' }}</span>
          <h2 class="show-nome">{{ show.nome }}</h2>
        </div>

        <!-- Detalhes -->
        <div class="show-details">
          <p><i class="fa-solid fa-calendar-days"></i> {{ formatarData(show.data) }}</p>
          <p><i class="fa-solid fa-location-dot"></i> {{ show.local }}</p>
          <p><i class="fa-solid fa-users"></i>
            <span :class="show.vagasDisponiveis <= 10 ? 'warning-text' : ''">
              {{ show.vagasDisponiveis }} vagas restantes
            </span>
          </p>
        </div>

        <!-- Preço -->
        <div class="show-preco">
          {{ formatarPreco(show.preco) }}
          <span class="preco-label">por ingresso</span>
        </div>

        <!-- Compra -->
        <div v-if="show.vagasDisponiveis > 0" class="show-compra">
          <div class="qtd-control">
            <button @click="setQtd(show.id, getQtd(show.id) - 1)">−</button>
            <span>{{ getQtd(show.id) }}</span>
            <button @click="setQtd(show.id, getQtd(show.id) + 1)">+</button>
          </div>

          <button
            class="btn btn-primary"
            :disabled="ticketStore.carregando"
            @click="comprar(show)"
          >
            <i class="fa-solid fa-cart-shopping"></i>
            {{ ticketStore.carregando ? 'Processando...' : 'Comprar' }}
          </button>
        </div>

        <!-- Sucesso -->
        <div v-if="sucesso[show.id]" class="alert-sucesso">
          <i class="fa-solid fa-circle-check"></i> Ingresso comprado com sucesso!
        </div>
      </article>
    </div>

    <!-- CTA para não logados -->
    <div v-if="!authStore.user" class="cta-login">
      <i class="fa-solid fa-circle-info"></i>
      Você precisa estar logado para comprar ingressos.
      <router-link to="/login" class="btn btn-primary">
        <i class="fa-solid fa-right-to-bracket"></i> Fazer Login
      </router-link>
    </div>
  </div>
</template>
