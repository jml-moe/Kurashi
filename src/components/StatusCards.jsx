import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../assets/theme';
import { Archive, HandCoins, ShoppingCart } from 'lucide-react-native';

// Memetakan label status ke ikon dan warna — tetap di komponen anak agar parent hanya mengirim { label, count }
function getIconMetaForLabel(label) {
  switch (label) {
    case 'Dimiliki':
      return { Icon: Archive, iconColor: colors.primary() };
    case 'Dipinjamkan':
      return { Icon: HandCoins, iconColor: colors.accent() };
    case 'Dijual':
      return { Icon: ShoppingCart, iconColor: colors.muted() };
    default:
      return { Icon: Archive, iconColor: colors.muted() };
  }
}

// StatusCards — menampilkan ringkasan jumlah barang per status; data berasal dari props stats
export default function StatusCards({ stats }) {
  return (
    <View style={styles.row}>
      {stats.map((row) => (
        <StatusCard key={row.label} label={row.label} count={row.count} />
      ))}
    </View>
  );
}

// StatusCard — satu kartu status: ikon diambil dari label via getIconMetaForLabel
function StatusCard({ label, count }) {
  const { Icon, iconColor } = getIconMetaForLabel(label);
  return (
    <View style={styles.card}>
      <Icon size={20} color={iconColor} />
      <Text style={styles.count}>{count}</Text>
      <Text style={styles.label}>{label}</Text>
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
