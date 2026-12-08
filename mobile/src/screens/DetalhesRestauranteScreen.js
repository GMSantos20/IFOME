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

// Tela 4: Detalhes do restaurante e cardápio
export default function DetalhesRestauranteScreen({ route, navigation }) {
  const { restauranteId } = route.params;
  const { restaurantes, pratos, excluirRestaurante } = useIfome();

  const restaurante = restaurantes.find((item) => item.id === restauranteId);
  const cardapio = pratos.filter((prato) => prato.restaurantId === restauranteId);

  if (!restaurante) {
    return (
      <View style={styles.centro}>
        <Text>Restaurante não encontrado.</Text>
      </View>
    );
  }

  async function remover() {
    await excluirRestaurante(restaurante.id);
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      <View style={styles.caixa}>
        {restaurante.image && restaurante.image.startsWith('http') ? (
          <Image source={{ uri: restaurante.image }} style={styles.banner} />
        ) : (
          <View style={styles.bannerCaixa}>
            <Text style={styles.bannerEmoji}>🍽️</Text>
          </View>
        )}

        <Text style={styles.nome}>{restaurante.name}</Text>
        <Text style={styles.categoria}>
          {restaurante.category} • Nota: {restaurante.rating} ★
        </Text>
        <Text style={styles.descricao}>{restaurante.description}</Text>
        <Text style={styles.info}>Endereço: {restaurante.address}</Text>
        <Text style={styles.info}>
          Entrega: R$ {Number(restaurante.deliveryFee).toFixed(2)} | Tempo:{' '}
          {restaurante.deliveryTime}
        </Text>

        <View style={styles.botoesLinha}>
          <TouchableOpacity
            style={styles.botaoAzul}
            onPress={() =>
              navigation.navigate('EditarRestaurante', {
                restauranteId: restaurante.id,
              })
            }
          >
            <Text style={styles.textoBotao}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoLaranja}
            onPress={() =>
              navigation.navigate('Avaliar', {
                tipo: 'restaurante',
                id: restaurante.id,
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

      {/* Cardápio do restaurante */}
      <View style={styles.secaoCabecalho}>
        <Text style={styles.secaoTitulo}>Cardápio</Text>
        <TouchableOpacity
          style={styles.botaoNovoPrato}
          onPress={() =>
            navigation.navigate('CadastrarPrato', {
              restaurantId: restaurante.id,
            })
          }
        >
          <Text style={styles.textoBotao}>+ Cadastrar Prato</Text>
        </TouchableOpacity>
      </View>

      {cardapio.length === 0 ? (
        <Text style={styles.vazio}>Nenhum prato cadastrado neste restaurante.</Text>
      ) : (
        cardapio.map((prato) => (
          <TouchableOpacity
            key={prato.id}
            style={styles.pratoCard}
            onPress={() =>
              navigation.navigate('DetalhesPrato', { pratoId: prato.id })
            }
          >
            {prato.image && prato.image.startsWith('http') ? (
              <Image source={{ uri: prato.image }} style={styles.pratoImagem} />
            ) : (
              <View style={styles.pratoImagemCaixa}>
                <Text style={styles.pratoEmoji}>🍔</Text>
              </View>
            )}

            <View style={styles.pratoInfo}>
              <Text style={styles.pratoNome}>{prato.name}</Text>
              <Text style={styles.pratoDescricao}>{prato.description}</Text>
              <Text style={styles.pratoPreco}>
                R$ {Number(prato.price).toFixed(2)} •{' '}
                {prato.available ? 'Disponível' : 'Indisponível'}
              </Text>
            </View>
          </TouchableOpacity>
        ))
      )}

      {/* Avaliações do restaurante */}
      <Text style={[styles.secaoTitulo, { marginTop: 18 }]}>
        Avaliações do Restaurante ({restaurante.evaluations.length})
      </Text>

      {restaurante.evaluations.length === 0 ? (
        <Text style={styles.vazio}>Nenhuma avaliação ainda.</Text>
      ) : (
        restaurante.evaluations.map((av) => (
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
    height: 150,
    borderRadius: 8,
    marginBottom: 12,
  },
  bannerCaixa: {
    width: '100%',
    height: 110,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#fde8e2',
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
  descricao: {
    fontSize: 14,
    color: '#444',
    marginTop: 8,
  },
  info: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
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
  secaoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  secaoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },
  botaoNovoPrato: {
    backgroundColor: '#c93818',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  vazio: {
    color: '#666',
    marginBottom: 12,
  },
  pratoCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  pratoImagem: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
  pratoImagemCaixa: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#fef3c7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pratoEmoji: {
    fontSize: 24,
  },
  pratoInfo: {
    flex: 1,
  },
  pratoNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  pratoDescricao: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  pratoPreco: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#15803d',
    marginTop: 6,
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
