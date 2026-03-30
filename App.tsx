import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import des fichiers fils
import HomeScreen from './src/screens/HomeScreen';
import FeaturScreen from './src/screens/FeaturScreen';
import ContactScreen from './src/screens/ContactScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#007AFF' }}>
        <Tab.Screen name="Accueil" component={HomeScreen} />
        <Tab.Screen name="Fonctionnalités" component={FeaturScreen} />
        <Tab.Screen name="Contact" component={ContactScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}