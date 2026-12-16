import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import AvistamentosScreen from '../screens/AvistamentosScreen';
import DetalhesScreen from '../screens/DetalhesScreen';
import CadastroApelidoScreen from '../screens/CadastroApelidoScreen';
import MeusPokemonScreen from '../screens/MeusPokemonScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function AvistamentosStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#E3350D' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="Avistamentos"
        component={AvistamentosScreen}
        options={{ title: 'Avistamentos' }}
      />
      <Stack.Screen
        name="Detalhes"
        component={DetalhesScreen}
        options={{ title: 'Detalhes e Captura' }}
      />
      <Stack.Screen
        name="CadastroApelido"
        component={CadastroApelidoScreen}
        options={{ title: 'Registrar Pokémon' }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: '#E3350D',
          tabBarInactiveTintColor: '#6B7280',
          tabBarIcon: ({ color, size }) => {
            const icone =
              route.name === 'AvistamentosTab' ? 'compass' : 'albums';
            return <Ionicons name={icone} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="AvistamentosTab"
          component={AvistamentosStack}
          options={{
            title: 'Avistamentos',
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="MeusPokemon"
          component={MeusPokemonScreen}
          options={{
            title: 'Meus Pokémon',
            headerStyle: { backgroundColor: '#E3350D' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}