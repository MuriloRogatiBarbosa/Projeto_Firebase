# 🎵 ShowTickets — Vue 3 + Firebase + Pinia

Sistema de venda de ingressos de show com autenticação, banco de dados em tempo real e controle de vagas.

## Tecnologias

- **Vue 3** (Composition API + `<script setup>`)
- **Pinia** — gerenciamento de estado global
- **Vue Router** — rotas com guard de autenticação
- **Firebase Authentication** — login/cadastro por e-mail
- **Firebase Firestore** — banco de dados em tempo real

---

## Estrutura do Projeto

```
src/
├── firebase/
│   └── config.js          # Inicialização do Firebase
├── stores/
│   ├── authStore.js        # Store de autenticação (Pinia)
│   └── ticketStore.js      # Store de shows e ingressos (Pinia)
├── router/
│   └── index.js            # Rotas + guard de autenticação
├── views/
│   ├── HomeView.vue         # Página inicial
│   ├── LoginView.vue        # Login e cadastro
│   ├── ShowsView.vue        # Lista de shows + compra
│   ├── MeusIngressosView.vue # Histórico de compras
│   └── AdminView.vue        # Painel de administração
├── App.vue                  # Layout + navbar
├── main.js                  # Ponto de entrada
└── style.css                # CSS global
```

---

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev
```

---

## Configurar Firebase

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Crie um projeto ou use um existente
3. Ative **Authentication → E-mail/Senha**
4. Crie o banco **Firestore Database**
5. Substitua as configurações em `src/firebase/config.js`

### Regras do Firestore (para desenvolvimento)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /shows/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /ingressos/{id} {
      allow read, write: if request.auth != null;
    }
  }
}
```

---

## Funcionalidades

| Tela | Descrição |
|------|-----------|
| **Home** | Boas-vindas, status de login |
| **Shows** | Lista todos os shows com vagas e preços |
| **Comprar** | Seleciona quantidade e compra ingresso |
| **Meus Ingressos** | Histórico de compras do usuário logado |
| **Admin** | Cadastra novos shows (autenticado) |

---

## Coleções no Firestore

### `shows`
| Campo | Tipo | Descrição |
|-------|------|-----------|
| nome | string | Nome do show |
| data | string | Data do evento |
| local | string | Local do evento |
| genero | string | Gênero musical |
| preco | number | Preço por ingresso |
| vagasDisponiveis | number | Vagas restantes |

### `ingressos`
| Campo | Tipo | Descrição |
|-------|------|-----------|
| userId | string | UID do usuário |
| userEmail | string | E-mail do usuário |
| showId | string | ID do show |
| showNome | string | Nome do show |
| quantidade | number | Qtd de ingressos |
| totalPago | number | Valor total |
| compradoEm | timestamp | Data da compra |
