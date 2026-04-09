// ============================================================================
// ARQUIVO: firebase/config.js
//
// Inicializa o Firebase e exporta os serviços usados no projeto:
//   auth → Firebase Authentication (login/logout)
//   db   → Firestore (banco de dados)
//
// IMPORTANTE: substitua as configurações abaixo pelas do SEU projeto Firebase.
// ============================================================================

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Configurações do projeto Firebase
// Acesse: https://console.firebase.google.com → seu projeto → Configurações
const firebaseConfig = {
  apiKey: "AIzaSyB6stM5LsKhBOJBtUxVmyO-DwBxIxG4iNo",
  authDomain: "vue-firebase-pinia-d0d4b.firebaseapp.com",
  projectId: "vue-firebase-pinia-d0d4b",
  storageBucket: "vue-firebase-pinia-d0d4b.firebasestorage.app",
  messagingSenderId: "439134909057",
  appId: "1:439134909057:web:571eb9bd0f53844d291380"
}

// Inicializa o app Firebase
const app = initializeApp(firebaseConfig)

// Exporta os serviços
const auth = getAuth(app)
const db = getFirestore(app)

export { auth, db }
