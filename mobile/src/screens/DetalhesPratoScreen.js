import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useIfome } from '../context/IfomeContext';

// Tela 7: Detalhes do prato
export default function DetalhesPratoScreen({ route, navigation }) {
  const { pratoId } = route.params;
  const { pratos, excluirPrato } = useIfome();

  const prato = pratos.find((item) => item.id === pratoId);

  if (!prato) {
    return (
      <View style={styles.centro}>
        <Text>Prato não encontrado.</Text>
      </View>
    );
  }

  async function remover() {
    await excluirPrato(prato.id);
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      <View style={styles.caixa}>
        {prato.image && prato.image.startsWith('http') ? (
          <Image source={{ uri: prato.image }} style={styles.banner} />
        ) : (
          <View style={styles.bannerCaixa}>
            <Text style={styles.bannerEmoji}>🍔</Text>
          </View>
        )}

        <Text style={styles.nome}>{prato.name}</Text>
        <Text style={styles.categoria}>
          {prato.category} • Nota: {prato.rating} ★
        </Text>
        <Text style={styles.preco}>R$ {Number(prato.price).toFixed(2)}</Text>
        <Text style={styles.disponibilidade}>
          Status: {prato.available ? 'Disponível' : 'Indisponível'}
        </Text>
        <Text style={styles.descricao}>{prato.description}</Text>

        <View style={styles.botoesLinha}>
          <TouchableOpacity
            style={styles.botaoAzul}
            onPress={() =>
              navigation.navigate('EditarPrato', { pratoId: prato.id })
            }
          >
            <Text style={styles.textoBotao}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoLaranja}
            onPress={() =>
              navigation.navigate('Avaliar', {
                tipo: 'prato',
                id: prato.id,
              })
            }
          >
            <Text style={styles.textoBotao}>Avaliar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoVermelho} onPress={remover}>
            <Text style={styles.textoBotao}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.secaoTitulo}>
        Avaliações do Prato ({prato.evaluations.length})
      </Text>

      {prato.evaluations.length === 0 ? (
        <Text style={styles.vazio}>Nenhuma avaliação ainda.</Text>
      ) : (
        prato.evaluations.map((av) => (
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
  caixa: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    marginBottom: 18,
  },
  banner: {
    width: '100%',
    height: 160,
    borderRadius: 8,
    marginBottom: 12,
  },
  bannerCaixa: {
    width: '100%',
    height: 110,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#fef3c7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerEmoji: {
    fontSize: 44,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
  },
  categoria: {
    fontSize: 14,
    color: '#c93818',
    fontWeight: 'bold',
    marginTop: 4,
  },
  preco: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#15803d',
    marginTop: 8,
  },
  disponibilidade: {
    fontSize: 14,
    color: '#444',
    marginTop: 4,
  },
  descricao: {
    fontSize: 14,
    color: '#555',
    marginTop: 8,
  },
  botoesLinha: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  botaoAzul: {
    flex: 1,
    backgroundColor: '#2563eb',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoLaranja: {
    flex: 1,
    backgroundColor: '#d97706',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoVermelho: {
    flex: 1,
    backgroundColor: '#dc2626',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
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
