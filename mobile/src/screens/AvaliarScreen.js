import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useIfome } from '../context/IfomeContext';

// Tela 8: Avaliar restaurante ou prato
export default function AvaliarScreen({ route }) {
  const { tipo, id } = route.params;
  const { restaurantes, pratos, avaliarRestaurante, avaliarPrato } = useIfome();

  const [score, setScore] = useState(5);
  const [comment, setComment] = useState('');

  const alvo =
    tipo === 'restaurante'
      ? restaurantes.find((item) => item.id === id)
      : pratos.find((item) => item.id === id);

  if (!alvo) {
    return (
      <View style={styles.centro}>
        <Text>Item não encontrado.</Text>
      </View>
    );
  }

  async function enviarAvaliacao() {
    if (tipo === 'restaurante') {
      await avaliarRestaurante(id, score, comment);
    } else {
      await avaliarPrato(id, score, comment);
    }
    setComment('');
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>{alvo.name}</Text>
      <Text style={styles.subtitulo}>Nota atual: {alvo.rating} ★</Text>

      <View style={styles.formulario}>
        <Text style={styles.label}>Escolha uma nota:</Text>
        <View style={styles.notasLinha}>
          {[1, 2, 3, 4, 5].map((numero) => (
            <TouchableOpacity
              key={numero}
              style={[
                styles.botaoNota,
                score === numero && styles.botaoNotaAtivo,
              ]}
              onPress={() => setScore(numero)}
            >
              <Text
                style={[
                  styles.textoNota,
                  score === numero && styles.textoNotaAtivo,
                ]}
              >
                {numero} ★
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Comentário:</Text>
        <TextInput
          style={styles.input}
          placeholder="Escreva o que achou..."
          value={comment}
          onChangeText={setComment}
        />

        <TouchableOpacity style={styles.botaoEnviar} onPress={enviarAvaliacao}>
          <Text style={styles.textoBotao}>Enviar Avaliação</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.secaoTitulo}>
        Avaliações existentes ({alvo.evaluations.length})
      </Text>

      {alvo.evaluations.length === 0 ? (
        <Text style={styles.vazio}>Nenhuma avaliação cadastrada.</Text>
      ) : (
        alvo.evaluations.map((av) => (
          <View key={av.id} style={styles.avaliacaoCard}>
            <Text style={styles.avaliacaoNota}>Nota: {av.score} ★</Text>
            <Text style={styles.avaliacaoComentario}>{av.comment}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  conteudo: {
    padding: 16,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
  },
  subtitulo: {
    fontSize: 14,
    color: '#c93818',
    fontWeight: 'bold',
    marginBottom: 14,
  },
  formulario: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  notasLinha: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  botaoNota: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  botaoNotaAtivo: {
    backgroundColor: '#d97706',
    borderColor: '#d97706',
  },
  textoNota: {
    color: '#333',
    fontWeight: 'bold',
  },
  textoNotaAtivo: {
    color: '#fff',
  },
  input: {
    backgroundColor: '#fafafa',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  botaoEnviar: {
    backgroundColor: '#c93818',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  secaoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10,
  },
  vazio: {
    color: '#666',
  },
  avaliacaoCard: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    marginBottom: 8,
  },
  avaliacaoNota: {
    fontWeight: 'bold',
    color: '#d97706',
  },
  avaliacaoComentario: {
    color: '#333',
    marginTop: 4,
  },
});
