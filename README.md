# iFome - Projeto Mobile (React Native JS + Context API + Node/Express)

Aplicação estilo iFood rodando no **navegador via Expo Web**, utilizando **React Native (JavaScript)**, **React Navigation**, **Context API**, **requisições HTTP (Callback, Promise e Async/Await)** e **Backend em Node.js + Express + nodemon** com armazenamento **em memória (arrays)**.

## Estrutura do Projeto

- `backend/` — API REST com Node.js, Express e nodemon:
  - `src/data/dados.js`: arrays `restaurants` e `dishes` em memória.
  - `src/routes/restaurantes.js`: CRUD completo de restaurantes e avaliações (`GET`, `POST`, `PUT`, `DELETE`, `POST /:id/avaliacoes`).
  - `src/routes/pratos.js`: CRUD completo de pratos e avaliações (`GET`, `POST`, `PUT`, `DELETE`, `POST /:id/avaliacoes`).
- `mobile/` — App React Native (JavaScript) no navegador:
  - `src/services/api.js`: exemplos de HTTP com **Callback**, **Promise (`.then`)** e **Async/Await**.
  - `src/context/IfomeContext.js`: Context API com os estados globais e funções assíncronas (`async/await`).
  - `src/navigation/AppNavigator.js`: Stack Navigator ligando as 8 telas do projeto.
  - `src/screens/`:
    1. `CatalogoRestaurantesScreen.js` (Catálogo, busca e filtro por categoria)
    2. `CadastrarRestauranteScreen.js`
    3. `EditarRestauranteScreen.js`
    4. `DetalhesRestauranteScreen.js` (Detalhes, cardápio e avaliações)
    5. `CadastrarPratoScreen.js`
    6. `EditarPratoScreen.js`
    7. `DetalhesPratoScreen.js`
    8. `AvaliarScreen.js` (Avaliar restaurante ou prato)

## Como rodar

Abra **dois terminais** (no **Git Bash**, `npm` funciona normalmente) dentro da pasta `IFOME`:

### Terminal 1 — Backend (Node + Express + nodemon)
```bash
cd backend
npm run dev
```
API rodando em `http://localhost:3000`.

### Terminal 2 — Frontend (Expo no Navegador)
```bash
cd mobile
npm run web
```
O app abrirá no navegador em `http://localhost:8081`.

*(Se usar o PowerShell do Windows em vez do Git Bash, troque `npm` por `npm.cmd`.)*
