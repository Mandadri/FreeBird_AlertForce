import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Home, Users, AlertTriangle, Settings as Cog } from 'lucide-react-native';
import HomeScreen from './src/screens/Home';
import NearbyDevices from './src/screens/NearbyDevices';
import Alerts from './src/screens/Alerts';
import Settings from './src/screens/Settings';
import { Text, View } from 'react-native';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator screenOptions={{ headerShown: false, tabBarLabelStyle: { fontSize: 12 } }}>
        <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ size }) => <Home size={size} /> }} />
        <Tab.Screen name="Nearby" component={NearbyDevices} options={{ tabBarIcon: ({ size }) => <Users size={size} /> }} />
        <Tab.Screen name="Alerts" component={Alerts} options={{ tabBarIcon: ({ size }) => <AlertTriangle size={size} /> }} />
        <Tab.Screen name="Settings" component={Settings} options={{ tabBarIcon: ({ size }) => <Cog size={size} /> }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}