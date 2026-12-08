import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useIfome } from '../context/IfomeContext';

// Tela 2: Cadastrar restaurante
export default function CadastrarRestauranteScreen({ navigation }) {
  const { cadastrarRestaurante } = useIfome();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('/images/restaurante.jpg');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [deliveryFee, setDeliveryFee] = useState('');

  async function salvar() {
    await cadastrarRestaurante({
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
      <TextInput
        style={styles.input}
        placeholder="Ex: Pizzaria, Hamburgueria"
        value={category}
        onChangeText={setCategory}
      />

      <Text style={styles.label}>Imagem (URL ou caminho)</Text>
      <TextInput style={styles.input} value={image} onChangeText={setImage} />

      <Text style={styles.label}>Tempo estimado de entrega</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 30-45 min"
        value={deliveryTime}
        onChangeText={setDeliveryTime}
      />

      <Text style={styles.label}>Taxa de entrega (R$)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 5.00"
        keyboardType="numeric"
        value={deliveryFee}
        onChangeText={setDeliveryFee}
      />

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvar}>
        <Text style={styles.textoBotao}>Salvar Restaurante</Text>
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
