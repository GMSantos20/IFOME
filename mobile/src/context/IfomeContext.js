import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  buscarComCallback,
  buscarDados,
  enviarDados,
  verificarServidorPromise,
} from '../services/api';

const IfomeContext = createContext();

export function IfomeProvider({ children }) {
  const [restaurantes, setRestaurantes] = useState([]);
  const [pratos, setPratos] = useState([]);
  const [statusServidor, setStatusServidor] = useState('Conectando...');
  const [carregando, setCarregando] = useState(true);

  // Carrega os dados iniciais quando o app abre
  useEffect(() => {
    // Exemplo com Promise (.then)
    verificarServidorPromise().then((dados) => {
      setStatusServidor(dados.mensagem);
    });

    carregarDados();
  }, []);

  // Exemplo com Async / Await para buscar restaurantes e pratos
  async function carregarDados() {
    setCarregando(true);
    const listaRestaurantes = await buscarDados('/restaurantes');
    const listaPratos = await buscarDados('/pratos');

    setRestaurantes(listaRestaurantes);
    setPratos(listaPratos);
    setCarregando(false);
  }

  // Exemplo opcional usando Callback para recarregar apenas os pratos
  function recarregarPratosComCallback() {
    buscarComCallback('/pratos', (dados) => {
      setPratos(dados);
    });
  }

  // --- CRUD DE RESTAURANTES ---

  async function cadastrarRestaurante(novoRestaurante) {
    const criado = await enviarDados('/restaurantes', 'POST', novoRestaurante);
    setRestaurantes((lista) => [...lista, criado]);
  }

  async function editarRestaurante(id, dadosEditados) {
    const atualizado = await enviarDados('/restaurantes/' + id, 'PUT', dadosEditados);
    setRestaurantes((lista) =>
      lista.map((item) => (item.id === id ? atualizado : item))
    );
  }

  async function excluirRestaurante(id) {
    await enviarDados('/restaurantes/' + id, 'DELETE');
    setRestaurantes((lista) => lista.filter((item) => item.id !== id));
    setPratos((lista) => lista.filter((prato) => prato.restaurantId !== id));
  }

  // --- CRUD DE PRATOS ---

  async function cadastrarPrato(novoPrato) {
    const criado = await enviarDados('/pratos', 'POST', novoPrato);
    setPratos((lista) => [...lista, criado]);
  }

  async function editarPrato(id, dadosEditados) {
    const atualizado = await enviarDados('/pratos/' + id, 'PUT', dadosEditados);
    setPratos((lista) =>
      lista.map((item) => (item.id === id ? atualizado : item))
    );
  }

  async function excluirPrato(id) {
    await enviarDados('/pratos/' + id, 'DELETE');
    setPratos((lista) => lista.filter((item) => item.id !== id));
  }

  // --- AVALIAÇÕES ---

  async function avaliarRestaurante(id, score, comment) {
    const atualizado = await enviarDados(
      '/restaurantes/' + id + '/avaliacoes',
      'POST',
      { score, comment }
    );
    setRestaurantes((lista) =>
      lista.map((item) => (item.id === id ? atualizado : item))
    );
  }

  async function avaliarPrato(id, score, comment) {
    const atualizado = await enviarDados(
      '/pratos/' + id + '/avaliacoes',
      'POST',
      { score, comment }
    );
    setPratos((lista) =>
      lista.map((item) => (item.id === id ? atualizado : item))
    );
  }

  return (
    <IfomeContext.Provider
      value={{
        restaurantes,
        pratos,
        statusServidor,
        carregando,
        carregarDados,
        recarregarPratosComCallback,
        cadastrarRestaurante,
        editarRestaurante,
        excluirRestaurante,
        cadastrarPrato,
        editarPrato,
        excluirPrato,
        avaliarRestaurante,
        avaliarPrato,
      }}
    >
      {children}
    </IfomeContext.Provider>
  );
}

export function useIfome() {
  return useContext(IfomeContext);
}
