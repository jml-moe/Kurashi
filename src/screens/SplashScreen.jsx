import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../assets/theme';
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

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
