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
  Bell,
} from 'lucide-react-native';
import CategoryRow from '../components/CategoryRow';
import StatusCards from '../components/StatusCards';
import ItemList from '../components/ItemList';

// Data awal inventaris — satu sumber untuk filter, statistik, dan daftar
const INITIAL_ITEMS = [
  {
    id: 1,
    name: 'MacBook Air M2',
    category: 'Elektronik',
    condition: 'Baik',
    origin: 'Beli',
    date: '15 Jan 2024',
    value: 'Rp 18.500.000',
    status: 'Dimiliki',
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80',
  },
  {
    id: 2,
    name: 'Kamera Canon EOS R50',
    category: 'Elektronik',
    condition: 'Baru',
    origin: 'Hadiah',
    date: '28 Des 2024',
    value: 'Rp 12.000.000',
    status: 'Dipinjamkan',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80',
  },
  {
    id: 3,
    name: 'Jaket Kulit Vintage',
    category: 'Pakaian',
    condition: 'Perlu Perawatan',
    origin: 'Warisan',
    date: '10 Jul 2020',
    value: 'Rp 1.200.000',
    status: 'Dimiliki',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80',
  },
  {
    id: 4,
    name: 'Jam Tangan Seiko Presage',
    category: 'Koleksi',
    condition: 'Baik',
    origin: 'Beli',
    date: '22 Sep 2023',
    value: 'Rp 5.800.000',
    status: 'Dimiliki',
    image:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80',
  },
  {
    id: 5,
    name: 'Sepatu Nike Air Jordan 1',
    category: 'Pakaian',
    condition: 'Baru',
    origin: 'Beli',
    date: '05 Nov 2024',
    value: 'Rp 3.200.000',
    status: 'Dijual',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
  },
];

// Halaman utama — state filter kategori di sini; data dan ringkasan diteruskan ke anak lewat props
export default function KurashiHome() {
  const insets = useSafeAreaInsets();
  const items = INITIAL_ITEMS;

  // State: kategori yang dipilih pengguna untuk memfilter daftar barang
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
        contentContainerStyle={{ paddingBottom: insets.bottom + 8 }}
      >
        <Header />
        <Greeting totalCount={items.length} visibleCount={filteredItems.length} />
        <StatusCards stats={statusStats} />
        <CategoryRow
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <ItemList items={filteredItems} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Header() {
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
        <TouchableOpacity style={styles.iconBtn}>
          <Bell size={20} color={colors.text()} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Greeting — subtitle dari props parent agar jumlah total vs yang ditampilkan selalu sinkron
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
});
