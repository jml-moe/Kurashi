import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../assets/theme';
import { Eye, EyeOff } from 'lucide-react-native';
import { supabase } from '../libs/supabase';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [isDisabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    setDisabled(!(fullName.trim() && email.trim() && password.trim() && confirmPassword.trim()));
  }, [fullName, email, password, confirmPassword]);

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Password dan konfirmasi password tidak cocok.');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Error', 'Password minimal 8 karakter.');
      return;
    }
    if (!/^(?=.*[A-Za-z])(?=.*\d).+$/.test(password)) {
      Alert.alert('Error', 'Password harus mengandung huruf dan angka.');
      return;
    }
    setLoading(true);
    try {
      const { data: authData, error: signUpError } = await supabase.auth.signUp({ email, password });
      if (signUpError) throw signUpError;

      const { error: insertError } = await supabase.from('users').upsert({
        id: authData.user.id,
        full_name: fullName,
        email,
        photo_url: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=2680&q=80',
        created_at: new Date().toISOString(),
      });
      if (insertError) throw insertError;

      Alert.alert('Sukses', 'Akun berhasil dibuat. Silakan login.');
      navigation.navigate('Login');
    } catch (e) {
      console.error(e);
      Alert.alert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
            <View>
              <Text style={styles.header}>Daftar</Text>
              <Text style={styles.caption}>Buat akun Kurashi Anda sekarang.</Text>

              <View style={styles.form}>
                <FieldInput label="Nama Lengkap" placeholder="Masukkan nama lengkap" value={fullName} onChangeText={setFullName} />
                <FieldInput label="Email" placeholder="Masukkan email Anda" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
                <FieldInput label="Password" placeholder="Minimal 8 karakter" value={password} onChangeText={setPassword} secure toggleVisible={() => setPasswordVisible(!passwordVisible)} visible={passwordVisible} />
                <FieldInput label="Konfirmasi Password" placeholder="Ketik ulang password" value={confirmPassword} onChangeText={setConfirmPassword} secure toggleVisible={() => setConfirmPasswordVisible(!confirmPasswordVisible)} visible={confirmPasswordVisible} />
              </View>
            </View>

            <View style={styles.bottom}>
              <TouchableOpacity
                style={[btn.base, { backgroundColor: isDisabled ? colors.primary(0.4) : colors.primary() }]}
                onPress={handleRegister}
                disabled={isDisabled}
                activeOpacity={0.85}
              >
                {loading
                  ? <ActivityIndicator color={colors.white()} />
                  : <Text style={btn.label}>DAFTAR</Text>}
              </TouchableOpacity>

              <View style={styles.linkRow}>
                <Text style={styles.linkText}>Sudah punya akun? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text style={[styles.linkText, { color: colors.primary() }]}>Masuk</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

function FieldInput({ label, placeholder, value, onChangeText, keyboardType, autoCapitalize, secure, visible, toggleVisible }) {
  return (
    <View>
      <Text style={field.label}>{label}</Text>
      <View style={[field.box, secure && field.row]}>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={colors.muted()}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize || 'sentences'}
          secureTextEntry={secure && !visible}
          style={[field.input, secure && { flex: 1 }]}
        />
        {secure && (
          <TouchableOpacity onPress={toggleVisible}>
            {visible ? <Eye size={20} color={colors.muted()} /> : <EyeOff size={20} color={colors.muted()} />}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

export default Register;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background() },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
    justifyContent: 'space-between',
    gap: 32,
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
