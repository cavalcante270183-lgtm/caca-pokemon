export function formatarPokemonApi(data) {
  return {
    id: data.id,
    name: data.name,
    sprite:
      data.sprites?.other?.['official-artwork']?.front_default ||
      data.sprites?.front_default,
    types: data.types.map((item) => item.type.name),
    // A PokeAPI retorna altura em decímetros e peso em hectogramas
    height: data.height / 10, // metros
    weight: data.weight / 10, // kg
  };
}

export function criarRegistroCaptura(pokemon, apelidoDigitado) {
  const apelidoLimpo = apelidoDigitado ? apelidoDigitado.trim() : '';

  return {
    // ID único para cada captura (permite capturar dois da mesma espécie sem duplicar ID de registro)
    captureId: `${pokemon.id}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    pokemonId: pokemon.id,
    nomeOriginal: pokemon.name,
    apelido: apelidoLimpo.length > 0 ? apelidoLimpo : capitalizar(pokemon.name),
    sprite: pokemon.sprite,
    types: pokemon.types,
    dataCaptura: new Date().toLocaleString('pt-BR'),
  };
}

export function capitalizar(texto) {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}