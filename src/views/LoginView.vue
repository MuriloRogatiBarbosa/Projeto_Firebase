<script setup>
// LoginView — login e cadastro com Firebase Authentication
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth'
import { auth } from '../firebase/config'

const router = useRouter()

const email = ref('')
const senha = ref('')
const erro = ref('')
const carregando = ref(false)
const modo = ref('entrar') // 'entrar' | 'cadastrar'

const entrar = async () => {
  erro.value = ''
  carregando.value = true
  try {
    await signInWithEmailAndPassword(auth, email.value, senha.value)
    router.push('/shows')
  } catch (e) {
    erro.value = 'Não foi possível entrar. Verifique e-mail e senha.'
  } finally {
    carregando.value = false
  }
}

const registrar = async () => {
  erro.value = ''
  carregando.value = true
  try {
    await createUserWithEmailAndPassword(auth, email.value, senha.value)
    router.push('/shows')
  } catch (e) {
    if (e.code === 'auth/email-already-in-use') {
      erro.value = 'Este e-mail já está cadastrado.'
    } else if (e.code === 'auth/weak-password') {
      erro.value = 'A senha deve ter pelo menos 6 caracteres.'
    } else {
      erro.value = 'Não foi possível cadastrar. Verifique os dados.'
    }
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <section class="card login-card">
      <div class="login-header">
        <i class="fa-solid fa-ticket login-icon"></i>
        <h1>{{ modo === 'entrar' ? 'Bem-vindo de volta!' : 'Criar sua conta' }}</h1>
        <p class="muted">
          {{ modo === 'entrar'
            ? 'Entre para comprar seus ingressos.'
            : 'Cadastre-se gratuitamente e garanta sua vaga.' }}
        </p>
      </div>

      <!-- Abas -->
      <div class="tabs">
        <button
          :class="['tab', { active: modo === 'entrar' }]"
          @click="modo = 'entrar'; erro = ''"
        >
          <i class="fa-solid fa-right-to-bracket"></i> Entrar
        </button>
        <button
          :class="['tab', { active: modo === 'cadastrar' }]"
          @click="modo = 'cadastrar'; erro = ''"
        >
          <i class="fa-solid fa-user-plus"></i> Cadastrar
        </button>
      </div>

      <!-- Formulário -->
      <div class="form-fields">
        <label class="field">
          <span><i class="fa-solid fa-envelope"></i> E-mail</span>
          <input
            v-model="email"
            type="email"
            placeholder="seu@email.com"
            @keyup.enter="modo === 'entrar' ? entrar() : registrar()"
          />
        </label>

        <label class="field">
          <span><i class="fa-solid fa-lock"></i> Senha</span>
          <input
            v-model="senha"
            type="password"
            placeholder="mínimo 6 caracteres"
            @keyup.enter="modo === 'entrar' ? entrar() : registrar()"
          />
        </label>
      </div>

      <!-- Erro -->
      <p v-if="erro" class="error">
        <i class="fa-solid fa-triangle-exclamation"></i> {{ erro }}
      </p>

      <!-- Botão de ação -->
      <button
        v-if="modo === 'entrar'"
        class="btn btn-primary btn-full"
        :disabled="carregando"
        @click="entrar"
      >
        <i class="fa-solid fa-arrow-right"></i>
        {{ carregando ? 'Entrando...' : 'Entrar' }}
      </button>

      <button
        v-else
        class="btn btn-primary btn-full"
        :disabled="carregando"
        @click="registrar"
      >
        <i class="fa-solid fa-user-plus"></i>
        {{ carregando ? 'Criando conta...' : 'Criar Conta' }}
      </button>
    </section>
  </div>
</template>
