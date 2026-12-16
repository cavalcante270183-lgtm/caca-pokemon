import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Accelerometer } from 'expo-sensors';
import TypeBadge from '../components/TypeBadge';
import { capitalizar } from '../models/pokemonModel';

const LIMIAR_ARREMESSO = 1.8; // Celular parado ≈ 1.0 G; agitar passa de 1.8 G
const CHANCE_CAPTURA = 0.6;   // 60% de chance de capturar

export default function DetalhesScreen({ route, navigation }) {
  const { pokemon } = route.params;

  // Estados: 'parado' | 'monitorando' | 'capturado' | 'escapou'
  const [status, setStatus] = useState('parado');
  const [forcaAtual, setForcaAtual] = useState(0);

  const subscriptionRef = useRef(null);
  const timeoutRef = useRef(null);

  function pararAcelerometro() {
    if (subscriptionRef.current) {
      subscriptionRef.current.remove();
      subscriptionRef.current = null;
    }
  }

  // Limpeza obrigatória do sensor e do timer ao sair da tela
  useEffect(() => {
    return () => {
      pararAcelerometro();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function iniciarCaptura() {
    pararAcelerometro();
    setStatus('monitorando');
    setForcaAtual(0);

    Accelerometer.setUpdateInterval(100);

    subscriptionRef.current = Accelerometer.addListener(({ x, y, z }) => {
      // Calcula a magnitude total da aceleração nos 3 eixos
      const forca = Math.sqrt(x * x + y * y + z * z);
      setForcaAtual(forca);

      if (forca >= LIMIAR_ARREMESSO) {
        pararAcelerometro();
        processarArremesso();
      }
    });
  }

  function processarArremesso() {
    const capturou = Math.random() < CHANCE_CAPTURA;

    if (capturou) {
      setStatus('capturado');
      timeoutRef.current = setTimeout(() => {
        navigation.replace('CadastroApelido', { pokemon });
      }, 900);
    } else {
      setStatus('escapou');
    }
  }

  function cancelarCaptura() {
    pararAcelerometro();
    setStatus('parado');
    setForcaAtual(0);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.id}>#{String(pokemon.id).padStart(3, '0')}</Text>
        <Image source={{ uri: pokemon.sprite }} style={styles.imagem} />
        <Text style={styles.nome}>{capitalizar(pokemon.name)}</Text>

        <View style={styles.tiposRow}>
          {pokemon.types.map((tipo) => (
            <TypeBadge key={tipo} tipo={tipo} />
          ))}
        </View>

        <View style={styles.medidasRow}>
          <View style={styles.medidaBox}>
            <Text style={styles.medidaLabel}>Altura</Text>
            <Text style={styles.medidaValor}>{pokemon.height.toFixed(1)} m</Text>
          </View>
          <View style={styles.medidaBox}>
            <Text style={styles.medidaLabel}>Peso</Text>
            <Text style={styles.medidaValor}>{pokemon.weight.toFixed(1)} kg</Text>
          </View>
        </View>
      </View>

      {/* Área de interação da captura */}
      {status === 'parado' && (
        <TouchableOpacity style={styles.botaoCapturar} onPress={iniciarCaptura}>
          <Text style={styles.textoBotao}>Capturar</Text>
        </TouchableOpacity>
      )}

      {status === 'monitorando' && (
        <View style={styles.painelSensor}>
          <Text style={styles.tituloSensor}>
            Agite o celular para arremessar a Pokébola!
          </Text>
          <Text style={styles.textoForca}>
            Força atual: {forcaAtual.toFixed(2)} G (Meta: {LIMIAR_ARREMESSO} G)
          </Text>
          <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={cancelarCaptura}
          >
            <Text style={styles.textoBotao}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      )}

      {status === 'capturado' && (
        <View style={[styles.painelFeedback, styles.sucessoBox]}>
          <Text style={styles.tituloFeedback}>
            Sucesso! Você capturou {capitalizar(pokemon.name)}!
          </Text>
          <Text style={styles.subFeedback}>Abrindo tela de apelido...</Text>
        </View>
      )}

      {status === 'escapou' && (
        <View style={[styles.painelFeedback, styles.erroBox]}>
          <Text style={styles.tituloFeedback}>
            Oh não! {capitalizar(pokemon.name)} escapou!
          </Text>
          <View style={styles.botoesRow}>
            <TouchableOpacity
              style={[styles.botaoCapturar, styles.botaoFlex]}
              onPress={iniciarCaptura}
            >
              <Text style={styles.textoBotao}>Tentar novamente</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.botaoSecundario, styles.botaoFlex]}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.textoBotao}>Voltar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#F3F4F6',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 3,
    marginBottom: 20,
  },
  id: {
    alignSelf: 'flex-end',
    fontSize: 14,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  imagem: {
    width: 170,
    height: 170,
    resizeMode: 'contain',
  },
  nome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 8,
  },
  tiposRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 10,
  },
  medidasRow: {
    flexDirection: 'row',
    marginTop: 18,
    width: '100%',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 14,
  },
  medidaBox: {
    alignItems: 'center',
  },
  medidaLabel: {
    fontSize: 13,
    color: '#6B7280',
  },
  medidaValor: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 2,
  },
  botaoCapturar: {
    backgroundColor: '#E3350D',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  botaoSecundario: {
    backgroundColor: '#4B5563',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  painelSensor: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#F59E0B',
    borderRadius: 14,
    padding: 16,
  },
  tituloSensor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400E',
    textAlign: 'center',
    marginBottom: 8,
  },
  textoForca: {
    fontSize: 14,
    color: '#78350F',
    textAlign: 'center',
    marginBottom: 14,
  },
  painelFeedback: {
    borderRadius: 14,
    padding: 16,
  },
  sucessoBox: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#16A34A',
  },
  erroBox: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#DC2626',
  },
  tituloFeedback: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  subFeedback: {
    fontSize: 14,
    color: '#166534',
    textAlign: 'center',
  },
  botoesRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  botaoFlex: {
    flex: 1,
  },
});