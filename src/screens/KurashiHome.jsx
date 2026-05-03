import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../assets/theme';
import {
  Package,
  Search,
  User,
  Plus,
} from 'lucide-react-native';
import CategoryRow from '../components/CategoryRow';
import StatusCards from '../components/StatusCards';
import ItemList from '../components/ItemList';
import INITIAL_ITEMS from '../data/items';

export default function KurashiHome({ navigation }) {
  const insets = useSafeAreaInsets();
  const items = INITIAL_ITEMS;

  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Semua') return items;
    return items.filter((i) => i.category === selectedCategory);
  }, [items, selectedCategory]);

  const statusStats = useMemo(() => {
    const order = ['Dimiliki', 'Dipinjamkan', 'Dijual'];
    return order.map((label) => ({
      label,
      count: items.filter((i) => i.status === label).length,
    }));
  }, [items]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background()} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
      >
        <Header navigation={navigation} />
        <Greeting totalCount={items.length} visibleCount={filteredItems.length} />
        <StatusCards stats={statusStats} />
        <CategoryRow
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <ItemList
          items={filteredItems}
          onPressItem={(item) => navigation.navigate('ItemDetail', { item })}
        />
      </ScrollView>

      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + 20 }]}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('AddItem')}
      >
        <Plus size={24} color={colors.white()} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function Header({ navigation }) {
  return (
    <View style={styles.header}>
      <View style={styles.brandRow}>
        <Package size={22} color={colors.primary()} />
        <Text style={styles.brandText}>Kurashi</Text>
      </View>
      <View style={styles.headerIcons}>
        <TouchableOpacity style={styles.iconBtn}>
          <Search size={20} color={colors.text()} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => navigation.navigate('Profil')}
        >
          <User size={20} color={colors.text()} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Greeting({ totalCount, visibleCount }) {
  const sub =
    visibleCount === totalCount
      ? `${totalCount} barang tersimpan`
      : `Menampilkan ${visibleCount} dari ${totalCount} barang`;

  return (
    <View style={styles.greeting}>
      <Text style={styles.greetTitle}>Koleksi Saya</Text>
      <Text style={styles.greetSub}>{sub}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background(),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandText: {
    fontFamily: 'Playfair-Bold',
    fontSize: 22,
    color: colors.text(),
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: colors.surface(),
  },
  greeting: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greetTitle: {
    fontFamily: 'Playfair-SemiBold',
    fontSize: 26,
    color: colors.text(),
  },
  greetSub: {
    fontFamily: 'DM-Regular',
    fontSize: 14,
    color: colors.muted(),
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: colors.primary(),
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: colors.primary(),
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
