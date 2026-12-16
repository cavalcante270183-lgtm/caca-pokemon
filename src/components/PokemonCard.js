import React from 'react';
import { TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import { capitalizar } from '../models/pokemonModel';

export default function PokemonCard({ pokemon, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <Text style={styles.id}>#{String(pokemon.id).padStart(3, '0')}</Text>
      <Image source={{ uri: pokemon.sprite }} style={styles.imagem} />
      <Text style={styles.nome} numberOfLines={1}>
        {capitalizar(pokemon.name)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 6,
    padding: 12,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  id: {
    alignSelf: 'flex-end',
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  imagem: {
    width: 88,
    height: 88,
    resizeMode: 'contain',
    marginVertical: 4,
  },
  nome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1F2937',
  },
});