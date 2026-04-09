// ============================================================================
// ARQUIVO: stores/ticketStore.js
//
// Store global de ingressos usando Pinia.
// Gerencia a lista de shows disponíveis e as compras do usuário.
// ============================================================================

import { defineStore } from 'pinia'
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc,
  increment,
  serverTimestamp,
  getDocs
} from 'firebase/firestore'
import { auth, db } from '../firebase/config'

export const useTicketStore = defineStore('tickets', {
  state: () => ({
    // Lista de shows (vinda do Firestore)
    shows: [],
    // Ingressos comprados pelo usuário logado
    meusIngressos: [],
    // Cancelar listener de shows
    _unsubShows: null,
    // Cancelar listener de ingressos
    _unsubIngressos: null,
    carregando: false,
    erro: ''
  }),

  getters: {
    // Total gasto pelo usuário
    totalGasto: (state) => {
      return state.meusIngressos.reduce((acc, i) => acc + i.totalPago, 0)
    }
  },

  actions: {
    // ------------------------------------------------------------------
    // Escutar shows em tempo real (onSnapshot)
    // ------------------------------------------------------------------
    ouvirShows() {
      const q = query(collection(db, 'shows'))
      this._unsubShows = onSnapshot(q, (snapshot) => {
        this.shows = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
      })
    },

    // ------------------------------------------------------------------
    // Escutar ingressos do usuário logado em tempo real
    // ------------------------------------------------------------------
    ouvirMeusIngressos() {
      if (!auth.currentUser) return
      const q = query(
        collection(db, 'ingressos'),
        where('userId', '==', auth.currentUser.uid)
      )
      this._unsubIngressos = onSnapshot(q, (snapshot) => {
        this.meusIngressos = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
      })
    },

    // ------------------------------------------------------------------
    // Comprar ingresso — debita vagas e registra a compra
    // ------------------------------------------------------------------
    async comprarIngresso(show, quantidade) {
      this.erro = ''
      if (!auth.currentUser) {
        this.erro = 'Você precisa estar logado para comprar.'
        return false
      }
      if (quantidade < 1) {
        this.erro = 'Quantidade inválida.'
        return false
      }
      if (show.vagasDisponiveis < quantidade) {
        this.erro = 'Não há vagas suficientes para essa quantidade.'
        return false
      }

      try {
        this.carregando = true

        // 1. Debita as vagas no show
        const showRef = doc(db, 'shows', show.id)
        await updateDoc(showRef, {
          vagasDisponiveis: increment(-quantidade)
        })

        // 2. Registra o ingresso do usuário
        await addDoc(collection(db, 'ingressos'), {
          userId: auth.currentUser.uid,
          userEmail: auth.currentUser.email,
          showId: show.id,
          showNome: show.nome,
          showData: show.data,
          showLocal: show.local,
          quantidade,
          totalPago: show.preco * quantidade,
          compradoEm: serverTimestamp()
        })

        return true
      } catch (e) {
        this.erro = 'Erro ao realizar a compra. Tente novamente.'
        return false
      } finally {
        this.carregando = false
      }
    },

    // ------------------------------------------------------------------
    // Admin: criar um novo show
    // ------------------------------------------------------------------
    async criarShow(dados) {
      this.erro = ''
      try {
        await addDoc(collection(db, 'shows'), {
          ...dados,
          criadoEm: serverTimestamp()
        })
        return true
      } catch (e) {
        this.erro = 'Erro ao criar show.'
        return false
      }
    },

    // ------------------------------------------------------------------
    // Admin: deletar um show pelo ID
    // ------------------------------------------------------------------
    async deletarShow(showId) {
      this.erro = ''
      try {
        await deleteDoc(doc(db, 'shows', showId))
        return true
      } catch (e) {
        this.erro = 'Erro ao excluir show.'
        return false
      }
    },

    // ------------------------------------------------------------------
    // Cancelar listeners ao sair das telas
    // ------------------------------------------------------------------
    cancelarListeners() {
      if (this._unsubShows) this._unsubShows()
      if (this._unsubIngressos) this._unsubIngressos()
    }
  }
})
