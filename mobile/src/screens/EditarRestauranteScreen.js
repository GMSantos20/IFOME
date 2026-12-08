import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useIfome } from '../context/IfomeContext';

// Tela 3: Editar restaurante
export default function EditarRestauranteScreen({ route, navigation }) {
  const { restauranteId } = route.params;
  const { restaurantes, editarRestaurante } = useIfome();

  const restaurante = restaurantes.find((item) => item.id === restauranteId);

  const [name, setName] = useState(restaurante ? restaurante.name : '');
  const [description, setDescription] = useState(
    restaurante ? restaurante.description : ''
  );
  const [address, setAddress] = useState(restaurante ? restaurante.address : '');
  const [category, setCategory] = useState(restaurante ? restaurante.category : '');
  const [image, setImage] = useState(restaurante ? restaurante.image : '');
  const [deliveryTime, setDeliveryTime] = useState(
    restaurante ? restaurante.deliveryTime : ''
  );
  const [deliveryFee, setDeliveryFee] = useState(
    restaurante ? String(restaurante.deliveryFee) : '0'
  );

  async function salvarAlteracoes() {
    await editarRestaurante(restauranteId, {
      name,
      description,
      address,
      category,
      image,
      deliveryTime,
      deliveryFee: Number(deliveryFee),
    });

    navigation.goBack();
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      <Text style={styles.label}>Nome do restaurante</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>Endereço</Text>
      <TextInput style={styles.input} value={address} onChangeText={setAddress} />

      <Text style={styles.label}>Categoria</Text>
      <TextInput style={styles.input} value={category} onChangeText={setCategory} />

      <Text style={styles.label}>Imagem (URL ou caminho)</Text>
      <TextInput style={styles.input} value={image} onChangeText={setImage} />

      <Text style={styles.label}>Tempo estimado de entrega</Text>
      <TextInput
        style={styles.input}
        value={deliveryTime}
        onChangeText={setDeliveryTime}
      />

      <Text style={styles.label}>Taxa de entrega (R$)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={deliveryFee}
        onChangeText={setDeliveryFee}
      />

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarAlteracoes}>
        <Text style={styles.textoBotao}>Salvar Alterações</Text>
      </TouchableOpacity>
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
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  botaoSalvar: {
    backgroundColor: '#c93818',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
