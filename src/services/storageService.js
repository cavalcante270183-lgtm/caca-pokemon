import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@caca_pokemon:capturados';

export async function listarCapturados() {
  const dados = await AsyncStorage.getItem(STORAGE_KEY);
  return dados ? JSON.parse(dados) : [];
}

export async function salvarCapturado(novoRegistro) {
  const listaAtual = await listarCapturados();

  // Evita duplicidade do ID de captura
  const jaExiste = listaAtual.some(
    (item) => item.captureId === novoRegistro.captureId
  );
  if (jaExiste) {
    return listaAtual;
  }

  const novaLista = [novoRegistro, ...listaAtual];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
  return novaLista;
}

export async function removerCapturado(captureId) {
  const listaAtual = await listarCapturados();
  const novaLista = listaAtual.filter((item) => item.captureId !== captureId);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
  return novaLista;
}