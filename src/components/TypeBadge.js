import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CORES_TIPOS = {
  fire: '#F08030',
  water: '#6890F0',
  grass: '#78C850',
  electric: '#F8D030',
  psychic: '#F85888',
  ice: '#98D8D8',
  dragon: '#7038F8',
  dark: '#705848',
  fairy: '#EE99AC',
  normal: '#A8A878',
  fighting: '#C03028',
  flying: '#A890F0',
  poison: '#A040A0',
  ground: '#E0C068',
  rock: '#B8A038',
  bug: '#A8B820',
  ghost: '#705898',
  steel: '#B8B8D0',
};

export default function TypeBadge({ tipo }) {
  const corFundo = CORES_TIPOS[tipo] || '#6B7280';

  return (
    <View style={[styles.badge, { backgroundColor: corFundo }]}>
      <Text style={styles.texto}>{tipo.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 4,
  },
  texto: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
});