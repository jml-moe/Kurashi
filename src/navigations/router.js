import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, PlusCircle, User } from 'lucide-react-native';
import { colors } from '../../assets/theme';

import KurashiHome from '../screens/KurashiHome';
import ItemDetail from '../screens/ItemDetail';
import AddItem from '../screens/AddItem';
import Profile from '../screens/Profile';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="KurashiHome" component={KurashiHome} />
      <Stack.Screen name="ItemDetail" component={ItemDetail} />
    </Stack.Navigator>
  );
}

export default function Router() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary(),
        tabBarInactiveTintColor: colors.muted(),
        tabBarStyle: {
          backgroundColor: colors.white(),
          borderTopColor: colors.border(),
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'Home') return <Home size={size} color={color} />;
          if (route.name === 'AddItem') return <PlusCircle size={size} color={color} />;
          if (route.name === 'Profil') return <User size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="AddItem" component={AddItem} options={{ tabBarLabel: 'Tambah' }} />
      <Tab.Screen name="Profil" component={Profile} options={{ tabBarLabel: 'Profil' }} />
    </Tab.Navigator>
  );
}
