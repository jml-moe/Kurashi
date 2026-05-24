import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Keyboard,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../assets/theme';
import { Eye, EyeOff } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../libs/supabase';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isDisabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    setDisabled(!(email.trim() && password.trim()));
  }, [email, password]);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        Alert.alert('Login Gagal', error.message === 'Invalid login credentials'
          ? 'Email atau password salah.'
          : error.message);
        setLoading(false);
        return;
      }
      const currentTime = new Date().getTime();
      await AsyncStorage.setItem('userData', JSON.stringify({
        token: data.session.access_token,
        expires: currentTime + data.session.expires_in * 1000,
      }));
      navigation.replace('MainApp');
    } catch (e) {
      console.error(e);
      Alert.alert('Error', e.message);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View>
            <Text style={styles.header}>Masuk</Text>
            <Text style={styles.caption}>Selamat datang kembali di Kurashi!</Text>

            <View style={styles.form}>
              <View>
                <Text style={field.label}>Email</Text>
                <View style={field.box}>
                  <TextInput
                    placeholder="Masukkan email Anda"
                    placeholderTextColor={colors.muted()}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    inputMode="email"
                    autoCapitalize="none"
                    style={field.input}
                  />
                </View>
              </View>

              <View>
                <Text style={field.label}>Password</Text>
                <View style={[field.box, field.row]}>
                  <TextInput
                    placeholder="Masukkan password"
                    placeholderTextColor={colors.muted()}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!passwordVisible}
                    style={[field.input, { flex: 1 }]}
                  />
                  <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                    {passwordVisible
                      ? <Eye size={20} color={colors.muted()} />
                      : <EyeOff size={20} color={colors.muted()} />}
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.bottom}>
            <TouchableOpacity
              style={[btn.base, { backgroundColor: isDisabled ? colors.primary(0.4) : colors.primary() }]}
              onPress={handleLogin}
              disabled={isDisabled}
              activeOpacity={0.85}
            >
              {loading
                ? <ActivityIndicator color={colors.white()} />
                : <Text style={btn.label}>LOG IN</Text>}
            </TouchableOpacity>

            <View style={styles.linkRow}>
              <Text style={styles.linkText}>Belum punya akun? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={[styles.linkText, { color: colors.primary() }]}>Daftar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background() },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
    justifyContent: 'space-between',
  },
  header: {
    fontFamily: 'Playfair-Bold',
    fontSize: 32,
    color: colors.text(),
  },
  caption: {
    fontFamily: 'DM-Regular',
    fontSize: 14,
    color: colors.muted(),
    marginTop: 6,
    marginBottom: 36,
  },
  form: { gap: 20 },
  bottom: { gap: 14 },
  linkRow: { flexDirection: 'row', justifyContent: 'center' },
  linkText: { fontFamily: 'DM-Medium', fontSize: 14, color: colors.text() },
});

const field = StyleSheet.create({
  label: {
    fontFamily: 'DM-SemiBold',
    fontSize: 13,
    color: colors.text(),
    marginBottom: 6,
  },
  box: {
    backgroundColor: colors.white(),
    borderWidth: 1,
    borderColor: colors.border(),
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    fontFamily: 'DM-Regular',
    fontSize: 14,
    color: colors.text(),
    paddingVertical: 0,
  },
});

const btn = StyleSheet.create({
  base: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  label: {
    fontFamily: 'DM-SemiBold',
    fontSize: 14,
    color: colors.white(),
    letterSpacing: 1,
  },
});
