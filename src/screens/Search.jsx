import React, { useState, useMemo } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../assets/theme';
import SearchBar from '../components/SearchBar';
import ItemList from '../components/ItemList';
import INITIAL_ITEMS from '../data/items';

const Search = () => {
  const navigation = useNavigation();
  const [searchPhrase, setSearchPhrase] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchPhrase.trim().toLowerCase();
    if (!q) return INITIAL_ITEMS;
    return INITIAL_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }, [searchPhrase]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <SearchBar searchPhrase={searchPhrase} setSearchPhrase={setSearchPhrase} />
      </View>
      <View style={styles.results}>
        {filteredItems.length === 0 ? (
          <Text style={styles.empty}>Tidak ada barang ditemukan.</Text>
        ) : (
          <ItemList
            items={filteredItems}
            onPressItem={(item) => navigation.navigate('ItemDetail', { item })}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background(),
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: colors.background(),
  },
  results: {
    flex: 1,
  },
  empty: {
    fontFamily: 'DM-Regular',
    fontSize: 14,
    color: colors.muted(),
    textAlign: 'center',
    marginTop: 48,
  },
});
