import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useIfome } from '../context/IfomeContext';

// Tela 6: Editar prato
export default function EditarPratoScreen({ route, navigation }) {
  const { pratoId } = route.params;
  const { pratos, editarPrato } = useIfome();

  const prato = pratos.find((item) => item.id === pratoId);

  const [name, setName] = useState(prato ? prato.name : '');
  const [description, setDescription] = useState(prato ? prato.description : '');
  const [price, setPrice] = useState(prato ? String(prato.price) : '0');
  const [category, setCategory] = useState(prato ? prato.category : '');
  const [image, setImage] = useState(prato ? prato.image : '');
  const [available, setAvailable] = useState(prato ? prato.available : true);

  async function salvarAlteracoes() {
    await editarPrato(pratoId, {
      name,
      description,
      price: Number(price),
      category,
      image,
      available,
    });

    navigation.goBack();
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      <Text style={styles.label}>Nome do prato</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>Preço (R$)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Text style={styles.label}>Categoria</Text>
      <TextInput style={styles.input} value={category} onChangeText={setCategory} />

      <Text style={styles.label}>Imagem (URL ou caminho)</Text>
      <TextInput style={styles.input} value={image} onChangeText={setImage} />

      <View style={styles.linhaSwitch}>
        <Text style={styles.label}>Prato disponível?</Text>
        <Switch value={available} onValueChange={setAvailable} />
      </View>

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
  linhaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 16,
  },
  botaoSalvar: {
    backgroundColor: '#c93818',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
