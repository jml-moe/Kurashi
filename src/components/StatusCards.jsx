import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../assets/theme';
import { Archive, HandCoins, ShoppingCart } from 'lucide-react-native';

// Data statis ringkasan status kepemilikan barang
const statusData = [
  { label: 'Dimiliki', count: 8, icon: Archive, iconColor: colors.primary() },
  { label: 'Dipinjamkan', count: 3, icon: HandCoins, iconColor: colors.accent() },
  { label: 'Dijual', count: 1, icon: ShoppingCart, iconColor: colors.muted() },
];

// StatusCards — menampilkan tiga kartu ringkasan jumlah barang berdasarkan status kepemilikan
export default function StatusCards() {
  return (
    <View style={styles.row}>
      {statusData.map((item) => (
        <StatusCard key={item.label} item={item} />
      ))}
    </View>
  );
}

// StatusCard — satu kartu status yang menampilkan ikon, jumlah, dan label
function StatusCard({ item }) {
  const Icon = item.icon;
  return (
    <View style={styles.card}>
      <Icon size={20} color={item.iconColor} />
      <Text style={styles.count}>{item.count}</Text>
      <Text style={styles.label}>{item.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 12,
  },
  card: {
    flex: 1,
    backgroundColor: colors.surface(),
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 14,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border(),
  },
  count: {
    fontFamily: 'DM-Bold',
    fontSize: 22,
    color: colors.text(),
  },
  label: {
    fontFamily: 'DM-Medium',
    fontSize: 11,
    color: colors.muted(),
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
