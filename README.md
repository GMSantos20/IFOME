# IFOME - Ambiente de Desenvolvimento Mobile (Sem Banco de Dados)

Projeto base estilo iFood configurado para rodar **no navegador** (via Expo Web), utilizando **React Native com JavaScript**, **React Navigation**, **Node.js** e **nodemon**, com dados armazenados **em memória (arrays)**.

## Estrutura do Projeto

- `backend/` — API REST em Node.js + Express + CORS + nodemon com dados em arrays (`backend/src/data/memoryStore.js`).
- `mobile/` — App React Native (JavaScript) com Expo Web, React Navigation (Stack + Bottom Tabs) e gerenciamento de estado assíncrono via **Context API** (`mobile/src/context/`).

## Observação sobre PowerShell no Windows

Neste computador, a política de execução do PowerShell (`AllSigned`) bloqueia scripts `.ps1` não assinados como `npm.ps1` e `npx.ps1`. Por isso, use uma das opções abaixo:

1. Usar **`npm.cmd`** e **`npx.cmd`** no PowerShell (ex: `npm.cmd run dev`), **ou**
2. Abrir o terminal como **Prompt de Comando (CMD)** e rodar normalmente `npm run dev` / `npm run web`, **ou**
3. (Opcional) Liberar scripts locais no seu usuário PowerShell rodando uma única vez:
   ```powershell
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
   ```

## Como rodar o projeto

Abra **dois terminais** dentro da pasta `IFOME`:

### Terminal 1 — Backend (Node.js + nodemon)
```cmd
cd backend
npm.cmd run dev
```
A API ficará disponível em `http://localhost:3000`.

Rotas disponíveis inicialmente:
- `GET /health`
- `GET /restaurants` (aceita `?category=Lanches`)
- `GET /restaurants/:id`
- `GET /restaurants/:id/menu`
- `POST /restaurants`
- `GET /orders`
- `POST /orders`
- `PATCH /orders/:id/status`
- `DELETE /orders/:id`

### Terminal 2 — App React Native no Navegador (Expo Web)
```cmd
cd mobile
npm.cmd run web
```
O Expo abrirá o app no navegador (geralmente em `http://localhost:8081`).

> **Dica:** Os dados do backend ficam em arrays na memória em `backend/src/data/memoryStore.js`. Ao salvar qualquer arquivo em `backend/src/`, o `nodemon` reinicia o servidor automaticamente (o que limpa pedidos criados em memória durante os testes).
