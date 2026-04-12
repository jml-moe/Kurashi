import React, { useState } from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import { useFonts } from "expo-font";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { fontType, colors } from "./assets/theme";
import KurashiHome from "./src/screens/KurashiHome";
import ItemDetail from "./src/screens/ItemDetail";
import AddItem from "./src/screens/AddItem";
import Profile from "./src/screens/Profile";

export default function App() {
  const [fontsLoaded] = useFonts(fontType);
  const [screen, setScreen] = useState("Home");
  const [selectedItem, setSelectedItem] = useState(null);

  const navigate = (name, params) => {
    if (params?.item) setSelectedItem(params.item);
    setScreen(name);
  };

  const goBack = () => {
    setSelectedItem(null);
    setScreen("Home");
  };

  if (!fontsLoaded) {
    return (
      <SafeAreaProvider>
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.primary()} />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      {screen === "Home" && <KurashiHome navigate={navigate} />}
      {screen === "ItemDetail" && (
        <ItemDetail item={selectedItem} goBack={goBack} />
      )}
      {screen === "AddItem" && <AddItem goBack={goBack} />}
      {screen === "Profile" && <Profile goBack={goBack} />}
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
