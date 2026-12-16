import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { buscarPokemonsAleatorios } from '../services/pokeApiService';
import PokemonCard from '../components/PokemonCard';

export default function AvistamentosScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarAvistamentos() {
    try {
      setCarregando(true);
      setErro(null);
      const lista = await buscarPokemonsAleatorios(20);
      setPokemons(lista);
    } catch (e) {
      setErro('Não foi possível carregar os Pokémon. Verifique sua internet.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarAvistamentos();
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.botaoSortear, carregando && styles.botaoDesabilitado]}
        onPress={carregarAvistamentos}
        disabled={carregando}
      >
        <Text style={styles.textoBotao}>Sortear novos Pokémon</Text>
      </TouchableOpacity>

      {carregando ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#E3350D" />
          <Text style={styles.textoInfo}>Procurando Pokémon por perto...</Text>
        </View>
      ) : erro ? (
        <View style={styles.centro}>
          <Text style={styles.textoErro}>{erro}</Text>
          <TouchableOpacity
            style={styles.botaoTentar}
            onPress={carregarAvistamentos}
          >
            <Text style={styles.textoBotao}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <PokemonCard
              pokemon={item}
              onPress={() => navigation.navigate('Detalhes', { pokemon: item })}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  botaoSortear: {
    backgroundColor: '#E3350D',
    margin: 12,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  botaoDesabilitado: {
    opacity: 0.6,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  lista: {
    paddingHorizontal: 6,
    paddingBottom: 16,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  textoInfo: {
    marginTop: 12,
    fontSize: 15,
    color: '#4B5563',
  },
  textoErro: {
    fontSize: 15,
    color: '#B91C1C',
    textAlign: 'center',
    marginBottom: 16,
  },
  botaoTentar: {
    backgroundColor: '#1F2937',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
});