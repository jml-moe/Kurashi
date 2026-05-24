import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../assets/theme';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    checkToken();
  }, []);

  const checkToken = async () => {
    let target = 'Login';
    try {
      const userDataJSON = await AsyncStorage.getItem('userData');
      if (userDataJSON) {
        const { token, expires } = JSON.parse(userDataJSON);
        if (token && expires && new Date().getTime() <= expires) {
          target = 'MainApp';
        }
      }
    } catch (e) {
      console.error('Error reading token:', e);
    }
    setTimeout(() => navigation.replace(target), 1500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>KURASHI.</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.info}>Kelola koleksi barang Anda</Text>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background(),
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontFamily: 'Playfair-Bold',
    fontSize: 48,
    color: colors.text(),
    letterSpacing: 2,
  },
  infoContainer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  info: {
    fontFamily: 'DM-Regular',
    fontSize: 13,
    color: colors.muted(),
  },
});
