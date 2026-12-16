import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listarCapturados, removerCapturado } from '../services/storageService';
import { capitalizar } from '../models/pokemonModel';
import TypeBadge from '../components/TypeBadge';

export default function MeusPokemonScreen() {
  const [capturados, setCapturados] = useState([]);

  async function carregarColecao() {
    const lista = await listarCapturados();
    setCapturados(lista);
  }

  // Recarrega automaticamente sempre que o usuário abre esta aba
  useFocusEffect(
    useCallback(() => {
      carregarColecao();
    }, [])
  );

  function confirmarLibertacao(item) {
    Alert.alert(
      'Libertar Pokémon',
      `Deseja realmente libertar ${item.apelido} (${capitalizar(item.nomeOriginal)})?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Libertar',
          style: 'destructive',
          onPress: async () => {
            const listaAtualizada = await removerCapturado(item.captureId);
            setCapturados(listaAtualizada);
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={capturados}
        keyExtractor={(item) => item.captureId}
        contentContainerStyle={
          capturados.length === 0 ? styles.listaVazia : styles.lista
        }
        ListEmptyComponent={
          <View style={styles.vazioBox}>
            <Text style={styles.vazioTitulo}>Nenhum Pokémon capturado ainda</Text>
            <Text style={styles.vazioSubtitulo}>
              Vá até a aba "Avistamentos", escolha um Pokémon e agite o celular
              para capturá-lo!
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.sprite }} style={styles.imagem} />

            <View style={styles.info}>
              <Text style={styles.apelido}>{item.apelido}</Text>
              <Text style={styles.subInfo}>
                #{String(item.pokemonId).padStart(3, '0')} •{' '}
                {capitalizar(item.nomeOriginal)}
              </Text>

              <View style={styles.tiposRow}>
                {item.types?.map((tipo) => (
                  <TypeBadge key={tipo} tipo={tipo} />
                ))}
              </View>

              <Text style={styles.data}>Capturado em: {item.dataCaptura}</Text>
            </View>

            <TouchableOpacity
              style={styles.botaoLibertar}
              onPress={() => confirmarLibertacao(item)}
            >
              <Text style={styles.textoLibertar}>Libertar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  lista: {
    padding: 12,
  },
  listaVazia: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  vazioBox: {
    alignItems: 'center',
  },
  vazioTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },
  vazioSubtitulo: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 2,
  },
  imagem: {
    width: 72,
    height: 72,
    resizeMode: 'contain',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  apelido: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subInfo: {
    fontSize: 13,
    color: '#4B5563',
    marginBottom: 6,
  },
  tiposRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  data: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 4,
  },
  botaoLibertar: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  textoLibertar: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 12,
  },
});