// Endereço do backend Node + Express
export const API_URL = 'http://localhost:3000';

// 1) Exemplo de requisição HTTP usando CALLBACK
export function buscarComCallback(caminho, callback) {
  fetch(API_URL + caminho)
    .then((resposta) => resposta.json())
    .then((dados) => {
      callback(dados);
    });
}

// 2) Exemplo de requisição HTTP usando PROMISE (.then)
export function verificarServidorPromise() {
  return fetch(API_URL + '/').then((resposta) => resposta.json());
}

// 3) Funções usando ASYNC / AWAIT (padrão principal usado no Context API)
export async function buscarDados(caminho) {
  const resposta = await fetch(API_URL + caminho);
  const dados = await resposta.json();
  return dados;
}

export async function enviarDados(caminho, metodo, corpo) {
  const opcoes = {
    method: metodo,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (corpo) {
    opcoes.body = JSON.stringify(corpo);
  }

  const resposta = await fetch(API_URL + caminho, opcoes);
  const dados = await resposta.json();
  return dados;
}
