import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useIfome } from '../context/IfomeContext';

// Tela 1: Catálogo de restaurantes
export default function CatalogoRestaurantesScreen({ navigation }) {
  const { restaurantes, statusServidor, carregando } = useIfome();

  const [pesquisa, setPesquisa] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos');

  // Monta a lista de categorias existentes + "Todos"
  const categorias = ['Todos'];
  restaurantes.forEach((item) => {
    if (item.category && !categorias.includes(item.category)) {
      categorias.push(item.category);
    }
  });

  // Filtra restaurantes por pesquisa e categoria
  const restaurantesFiltrados = restaurantes.filter((item) => {
    const bateNome = item.name.toLowerCase().includes(pesquisa.toLowerCase());
    const bateCategoria =
      categoriaSelecionada === 'Todos' || item.category === categoriaSelecionada;
    return bateNome && bateCategoria;
  });

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>iFome</Text>
      <Text style={styles.status}>{statusServidor}</Text>

      <TextInput
        style={styles.input}
        placeholder="Pesquisar restaurante..."
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      {/* Filtro por categoria */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriasContainer}
      >
        {categorias.map((categoria) => (
          <TouchableOpacity
            key={categoria}
            style={[
              styles.botaoCategoria,
              categoriaSelecionada === categoria && styles.botaoCategoriaAtivo,
            ]}
            onPress={() => setCategoriaSelecionada(categoria)}
          >
            <Text
              style={[
                styles.textoCategoria,
                categoriaSelecionada === categoria && styles.textoCategoriaAtivo,
              ]}
            >
              {categoria}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={styles.botaoNovo}
        onPress={() => navigation.navigate('CadastrarRestaurante')}
      >
        <Text style={styles.textoBotaoNovo}>+ Cadastrar Restaurante</Text>
      </TouchableOpacity>

      {carregando ? (
        <Text style={styles.aviso}>Carregando restaurantes...</Text>
      ) : restaurantesFiltrados.length === 0 ? (
        <Text style={styles.aviso}>Nenhum restaurante encontrado.</Text>
      ) : (
        restaurantesFiltrados.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() =>
              navigation.navigate('DetalhesRestaurante', {
                restauranteId: item.id,
              })
            }
          >
            {item.image && item.image.startsWith('http') ? (
              <Image source={{ uri: item.image }} style={styles.imagem} />
            ) : (
              <View style={styles.imagemCaixa}>
                <Text style={styles.imagemTexto}>🍽️</Text>
              </View>
            )}

            <View style={styles.infoCard}>
              <Text style={styles.nome}>{item.name}</Text>
              <Text style={styles.categoria}>{item.category}</Text>
              <Text style={styles.detalhes}>
                Nota: {item.rating} ★ | Entrega: R$ {Number(item.deliveryFee).toFixed(2)} |{' '}
                {item.deliveryTime}
              </Text>
            </View>
          </TouchableOpacity>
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
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#c93818',
  },
  status: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  categoriasContainer: {
    marginBottom: 12,
  },
  botaoCategoria: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
  },
  botaoCategoriaAtivo: {
    backgroundColor: '#c93818',
    borderColor: '#c93818',
  },
  textoCategoria: {
    color: '#333',
  },
  textoCategoriaAtivo: {
    color: '#fff',
    fontWeight: 'bold',
  },
  botaoNovo: {
    backgroundColor: '#c93818',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  textoBotaoNovo: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  aviso: {
    textAlign: 'center',
    color: '#666',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  imagem: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 12,
  },
  imagemCaixa: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#fde8e2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagemTexto: {
    fontSize: 28,
  },
  infoCard: {
    flex: 1,
  },
  nome: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
  },
  categoria: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  detalhes: {
    fontSize: 13,
    color: '#444',
    marginTop: 6,
  },
});
