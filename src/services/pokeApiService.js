import { formatarPokemonApi } from '../models/pokemonModel';

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';
const MAX_POKEMON_ID = 649; // Gerações 1 a 5 (todos com sprites garantidos)

export async function buscarPokemonsAleatorios(quantidade = 20) {
  // Set garante que não haverá Pokémon repetido no mesmo sorteio
  const idsUnicos = new Set();
  while (idsUnicos.size < quantidade) {
    const idAleatorio = Math.floor(Math.random() * MAX_POKEMON_ID) + 1;
    idsUnicos.add(idAleatorio);
  }

  // Busca todos em paralelo para ficar rápido
  const requisicoes = Array.from(idsUnicos).map(async (id) => {
    const resposta = await fetch(`${BASE_URL}/${id}`);
    if (!resposta.ok) {
      throw new Error(`Erro ao buscar Pokémon #${id}`);
    }
    const json = await resposta.json();
    return formatarPokemonApi(json);
  });

  return Promise.all(requisicoes);
}