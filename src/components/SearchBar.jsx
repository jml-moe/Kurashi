import React, { useRef, useEffect } from 'react';
import { StyleSheet, View, TextInput, Animated, TouchableOpacity } from 'react-native';
import { Search, ArrowLeft, X } from 'lucide-react-native';
import { colors } from '../../assets/theme';
import { useNavigation } from '@react-navigation/native';

const SearchBar = ({ searchPhrase, setSearchPhrase }) => {
  const navigation = useNavigation();
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          gap: animation.interpolate({ inputRange: [0, 1], outputRange: [0, 12] }),
        },
      ]}
    >
      <Animated.View
        style={{
          transform: [
            {
              scale: animation.interpolate({
                inputRange: [0, 0.8, 1],
                outputRange: [0, 1.2, 1],
              }),
            },
          ],
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.6}>
          <ArrowLeft size={24} color={colors.muted()} />
        </TouchableOpacity>
      </Animated.View>

      <View style={styles.bar}>
        <Search size={18} color={searchPhrase ? colors.text() : colors.muted()} />
        <TextInput
          style={styles.input}
          placeholder="Cari barang..."
          placeholderTextColor={colors.muted()}
          value={searchPhrase}
          onChangeText={setSearchPhrase}
          autoFocus
          autoCorrect={false}
          underlineColorAndroid="transparent"
        />
        {searchPhrase ? (
          <TouchableOpacity onPress={() => setSearchPhrase('')} activeOpacity={0.6}>
            <X size={18} color={colors.text()} />
          </TouchableOpacity>
        ) : null}
      </View>
    </Animated.View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface(),
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    fontFamily: 'DM-Medium',
    fontSize: 14,
    color: colors.text(),
    padding: 0,
  },
});
