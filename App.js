import React from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import { useFonts } from "expo-font";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { fontType, colors } from "./assets/theme";
import KurashiHome from "./src/screens/KurashiHome";

// Komponen utama aplikasi — memuat font kustom lalu merender halaman beranda Kurashi
export default function App() {
  const [fontsLoaded] = useFonts(fontType);

  // SafeAreaProvider harus membungkus seluruh pohon UI agar inset aman (notch, status bar) tersedia di layar anak
  return (
    <SafeAreaProvider>
      {!fontsLoaded ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.primary()} />
        </View>
      ) : (
        <KurashiHome />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background(),
  },
});
