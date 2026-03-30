import React from 'react';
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

// Halaman utama Kurashi — menyusun seluruh section homepage: header, ringkasan status, kategori, dan daftar barang
export default function KurashiHome() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background()} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 8 }}
      >
        {/* Header brand dan ikon navigasi */}
        <Header />
        {/* Sapaan dan ringkasan jumlah koleksi */}
        <Greeting />
        {/* Kartu ringkasan status kepemilikan */}
        <StatusCards />
        {/* Baris kategori preset (chip horizontal) */}
        <CategoryRow />
        {/* Daftar barang koleksi */}
        <ItemList />
      </ScrollView>
    </SafeAreaView>
  );
}

// Header — menampilkan logo/brand Kurashi beserta ikon pencarian dan notifikasi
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

// Greeting — sapaan pengguna dan ringkasan jumlah total koleksi barang
function Greeting() {
  return (
    <View style={styles.greeting}>
      <Text style={styles.greetTitle}>Koleksi Saya</Text>
      <Text style={styles.greetSub}>12 barang tersimpan</Text>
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
