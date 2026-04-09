<script setup>
// AdminView — cria e monitora shows (área restrita para usuários logados)
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useTicketStore } from '../stores/ticketStore'

const ticketStore = useTicketStore()

// Formulário de novo show
const form = ref({
  nome: '',
  data: '',
  local: '',
  genero: '',
  preco: '',
  vagasDisponiveis: ''
})

const sucesso = ref(false)
const erro = ref('')

onMounted(() => {
  ticketStore.ouvirShows()
})

onBeforeUnmount(() => {
  if (ticketStore._unsubShows) ticketStore._unsubShows()
})

async function salvarShow() {
  erro.value = ''
  sucesso.value = false

  const { nome, data, local, preco, vagasDisponiveis } = form.value
  if (!nome || !data || !local || !preco || !vagasDisponiveis) {
    erro.value = 'Preencha todos os campos obrigatórios.'
    return
  }

  const ok = await ticketStore.criarShow({
    nome: form.value.nome,
    data: form.value.data,
    local: form.value.local,
    genero: form.value.genero,
    preco: Number(form.value.preco),
    vagasDisponiveis: Number(form.value.vagasDisponiveis)
  })

  if (ok) {
    sucesso.value = true
    form.value = { nome: '', data: '', local: '', genero: '', preco: '', vagasDisponiveis: '' }
    setTimeout(() => { sucesso.value = false }, 4000)
  } else {
    erro.value = ticketStore.erro || 'Erro ao salvar show.'
  }
}

function formatarPreco(preco) {
  return Number(preco).toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL'
  })
}

async function confirmarDelete(show) {
  const ok = confirm(`Tem certeza que deseja excluir "${show.nome}"?`)
  if (ok) {
    await ticketStore.deletarShow(show.id)
  }
}
</script>

<template>
  <div class="admin-page">
    <div class="page-header">
      <h1><i class="fa-solid fa-sliders"></i> Painel Admin</h1>
      <p class="muted">Cadastre novos shows e acompanhe os disponíveis.</p>
    </div>

    <!-- Formulário de cadastro -->
    <section class="card admin-form-card">
      <h2><i class="fa-solid fa-plus-circle"></i> Novo Show</h2>

      <div class="form-grid">
        <label class="field">
          <span>Nome do Show *</span>
          <input v-model="form.nome" type="text" placeholder="Ex: Rock in Rio 2025" />
        </label>

        <label class="field">
          <span>Gênero Musical</span>
          <input v-model="form.genero" type="text" placeholder="Ex: Rock, Pop, Sertanejo..." />
        </label>

        <label class="field">
          <span>Data do Evento *</span>
          <input v-model="form.data" type="date" />
        </label>

        <label class="field">
          <span>Local *</span>
          <input v-model="form.local" type="text" placeholder="Ex: Maracanã, Rio de Janeiro" />
        </label>

        <label class="field">
          <span>Preço por Ingresso (R$) *</span>
          <input v-model="form.preco" type="number" step="0.01" placeholder="Ex: 150.00" />
        </label>

        <label class="field">
          <span>Vagas Disponíveis *</span>
          <input v-model="form.vagasDisponiveis" type="number" placeholder="Ex: 500" />
        </label>
      </div>

      <div v-if="erro" class="error">
        <i class="fa-solid fa-triangle-exclamation"></i> {{ erro }}
      </div>

      <div v-if="sucesso" class="alert-sucesso">
        <i class="fa-solid fa-circle-check"></i> Show cadastrado com sucesso!
      </div>

      <button
        class="btn btn-primary"
        :disabled="ticketStore.carregando"
        @click="salvarShow"
      >
        <i class="fa-solid fa-plus"></i>
        {{ ticketStore.carregando ? 'Salvando...' : 'Cadastrar Show' }}
      </button>
    </section>

    <!-- Lista de shows cadastrados -->
    <section class="admin-shows">
      <h2><i class="fa-solid fa-list"></i> Shows Cadastrados ({{ ticketStore.shows.length }})</h2>

      <div v-if="!ticketStore.shows.length" class="empty-state">
        <i class="fa-solid fa-calendar-xmark"></i>
        <p>Nenhum show cadastrado ainda.</p>
      </div>

      <table v-else class="admin-table">
        <thead>
          <tr>
            <th>Show</th>
            <th>Gênero</th>
            <th>Data</th>
            <th>Local</th>
            <th>Preço</th>
            <th>Vagas</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="show in ticketStore.shows" :key="show.id">
            <td><strong>{{ show.nome }}</strong></td>
            <td>{{ show.genero || '—' }}</td>
            <td>{{ show.data }}</td>
            <td>{{ show.local }}</td>
            <td>{{ formatarPreco(show.preco) }}</td>
            <td>
              <span :class="['vagas-badge', show.vagasDisponiveis <= 0 ? 'esgotado' : show.vagasDisponiveis <= 10 ? 'baixo' : 'ok']">
                {{ show.vagasDisponiveis <= 0 ? 'Esgotado' : show.vagasDisponiveis + ' vagas' }}
              </span>
            </td>
            <td>
              <button class="btn-delete" @click="confirmarDelete(show)">
                <i class="fa-solid fa-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>
