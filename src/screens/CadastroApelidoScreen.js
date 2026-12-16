import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { capitalizar, criarRegistroCaptura } from '../models/pokemonModel';
import { salvarCapturado } from '../services/storageService';

export default function CadastroApelidoScreen({ route, navigation }) {
  const { pokemon } = route.params;
  const [apelido, setApelido] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function confirmarRegistro() {
    try {
      setSalvando(true);
      const registro = criarRegistroCaptura(pokemon, apelido);
      await salvarCapturado(registro);

      // Limpa a pilha da Aba 1 e leva o usuário direto para a Aba 2 (Meus Pokémon)
      navigation.popToTop();
      navigation.getParent()?.navigate('MeusPokemon');
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar o Pokémon.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.parabens}>Pokémon Capturado!</Text>
        <Image source={{ uri: pokemon.sprite }} style={styles.imagem} />
        <Text style={styles.nomeOriginal}>
          Nome original: {capitalizar(pokemon.name)}
        </Text>

        <Text style={styles.label}>Dê um apelido (opcional):</Text>
        <TextInput
          style={styles.input}
          placeholder={`Ex.: ${capitalizar(pokemon.name)}`}
          value={apelido}
          onChangeText={setApelido}
          maxLength={25}
        />
        <Text style={styles.dica}>
          Se deixar em branco, o nome padrão será mantido.
        </Text>

        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={confirmarRegistro}
          disabled={salvando}
        >
          <Text style={styles.textoBotao}>
            {salvando ? 'Salvando...' : 'Confirmar e Salvar'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
  },
  parabens: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#16A34A',
    textAlign: 'center',
    marginBottom: 10,
  },
  imagem: {
    width: 140,
    height: 140,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  nomeOriginal: {
    fontSize: 15,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
  },
  dica: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 6,
    marginBottom: 18,
  },
  botaoSalvar: {
    backgroundColor: '#E3350D',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});