import React from 'react';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, PlusCircle, User } from 'lucide-react-native';
import { colors } from '../../assets/theme';

import KurashiHome from '../screens/KurashiHome';
import ItemDetail from '../screens/ItemDetail';
import AddItem from '../screens/AddItem';
import Profile from '../screens/Profile';
import SplashScreen from '../screens/SplashScreen';
import Login from '../screens/Login';
import Register from '../screens/Register';
import Search from '../screens/Search';
import EditItem from '../screens/EditItem';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const slideOptions = {
  headerShown: false,
  ...TransitionPresets.SlideFromRightIOS,
};

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="KurashiHome" component={KurashiHome} />
      <Stack.Screen name="ItemDetail" component={ItemDetail} />
      <Stack.Screen name="SearchPage" component={Search} options={slideOptions} />
      <Stack.Screen name="EditItem" component={EditItem} options={slideOptions} />
    </Stack.Navigator>
  );
}

function MainApp() {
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

export default function Router() {
  return (
    <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" component={SplashScreen} options={slideOptions} />
      <Stack.Screen name="Login" component={Login} options={slideOptions} />
      <Stack.Screen name="Register" component={Register} options={slideOptions} />
      <Stack.Screen name="MainApp" component={MainApp} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
