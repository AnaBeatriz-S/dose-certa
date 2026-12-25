import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { COLORS } from './src/theme/colors';
import HojeScreen from './src/screens/HojeScreen';
import RemediosScreen from './src/screens/RemediosScreen';
import HistoricoScreen from './src/screens/HistoricoScreen';
import ConfigScreen from './src/screens/ConfigScreen';
import CadastroMedicamentoScreen from './src/screens/CadastroMedicamentoScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const ICONES_ABA = {
  Hoje: '📅',
  Remédios: '💊',
  Histórico: '📋',
  Config: '⚙️',
};

function AbasPrincipais() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: COLORS.primaria },
        headerTintColor: COLORS.branco,
        headerTitleStyle: { fontSize: 22, fontWeight: 'bold' },
        tabBarActiveTintColor: COLORS.primaria,
        tabBarInactiveTintColor: COLORS.textoSecundario,
        tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
        tabBarStyle: { paddingTop: 6, minHeight: 64 },
        tabBarIcon: () => (
          <Text style={{ fontSize: 22 }}>{ICONES_ABA[route.name]}</Text>
        ),
      })}
    >
      <Tab.Screen name="Hoje" component={HojeScreen} />
      <Tab.Screen name="Remédios" component={RemediosScreen} />
      <Tab.Screen name="Histórico" component={HistoricoScreen} />
      <Tab.Screen name="Config" component={ConfigScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="AbasPrincipais"
            component={AbasPrincipais}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CadastroMedicamento"
            component={CadastroMedicamentoScreen}
            options={({ route }) => ({
              title: route.params?.medicamento
                ? 'Editar Remédio'
                : 'Novo Remédio',
              headerStyle: { backgroundColor: COLORS.primaria },
              headerTintColor: COLORS.branco,
              headerTitleStyle: { fontSize: 22, fontWeight: 'bold' },
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
