import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../assets/theme';
import {
  ArrowLeft,
  Calendar,
  Tag,
  CircleDot,
  Heart,
  Edit3,
  Trash2,
} from 'lucide-react-native';
import ActionButton from '../components/ActionButton';

function getConditionColor(condition) {
  if (condition === 'Baru')
    return { solid: colors.primary(), faded: colors.primary(0.1) };
  if (condition === 'Baik')
    return { solid: colors.accent(), faded: colors.accent(0.1) };
  return { solid: 'rgba(217, 119, 6, 1)', faded: 'rgba(217, 119, 6, 0.1)' };
}

function getStatusColor(status) {
  switch (status) {
    case 'Dimiliki':
      return colors.primary();
    case 'Dipinjamkan':
      return colors.accent();
    case 'Dijual':
      return 'rgba(217, 119, 6, 1)';
    default:
      return colors.muted();
  }
}

export default function ItemDetail({ navigation, route }) {
  const item = route.params.item;
  const insets = useSafeAreaInsets();
  const conditionColor = getConditionColor(item.condition);
  const statusColor = getStatusColor(item.status);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      >
        {/* Gambar full-width dengan tombol back absolute */}
        <View style={styles.imageWrapper}>
          <Image source={{ uri: item.image }} style={styles.heroImage} />
          <View style={[styles.imageOverlay, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}
            >
              <ArrowLeft size={20} color={colors.white()} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.backBtn} activeOpacity={0.7}>
              <Heart size={20} color={colors.white()} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Konten detail */}
        <View style={styles.content}>
          <View style={styles.titleSection}>
            <Text style={styles.categoryLabel}>{item.category}</Text>
            <Text style={styles.itemName}>{item.name}</Text>
          </View>

          {/* Row status badges */}
          <View style={styles.badgeRow}>
            <View style={[styles.badge, { backgroundColor: conditionColor.faded }]}>
              <CircleDot size={12} color={conditionColor.solid} />
              <Text style={[styles.badgeText, { color: conditionColor.solid }]}>
                {item.condition}
              </Text>
            </View>
            <View style={[styles.badge, { backgroundColor: `${statusColor}15` }]}>
              <Text style={[styles.badgeText, { color: statusColor }]}>
                {item.status}
              </Text>
            </View>
          </View>

          {/* Info cards — 2 kolom (flexDirection: row, flex: 1) */}
          <View style={styles.infoGrid}>
            <InfoCard icon={Calendar} label="Tanggal" value={item.date} />
            <InfoCard icon={Tag} label="Asal" value={item.origin} />
          </View>

          {/* Estimasi nilai */}
          <View style={styles.valueSection}>
            <Text style={styles.valueLabel}>Estimasi Nilai</Text>
            <Text style={styles.valueAmount}>{item.value}</Text>
          </View>

          {/* Tombol aksi */}
          <View style={styles.actionRow}>
            <ActionButton
              label="Edit"
              variant="outline"
              icon={Edit3}
              style={styles.actionBtn}
              onPress={() => {}}
            />
            <ActionButton
              label="Hapus"
              variant="outline"
              icon={Trash2}
              style={styles.actionBtn}
              onPress={() => {}}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function InfoCard({ icon: Icon, label, value }) {
  return (
    <View style={styles.infoCard}>
      <Icon size={16} color={colors.primary()} />
      <View style={styles.infoCardText}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background(),
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    height: 300,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    gap: 20,
  },
  titleSection: {
    gap: 6,
  },
  categoryLabel: {
    fontFamily: 'DM-SemiBold',
    fontSize: 12,
    color: colors.primary(),
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  itemName: {
    fontFamily: 'Playfair-Bold',
    fontSize: 26,
    color: colors.text(),
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  badgeText: {
    fontFamily: 'DM-Medium',
    fontSize: 12,
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  infoCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface(),
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border(),
  },
  infoCardText: {
    gap: 2,
  },
  infoLabel: {
    fontFamily: 'DM-Regular',
    fontSize: 11,
    color: colors.muted(),
  },
  infoValue: {
    fontFamily: 'DM-SemiBold',
    fontSize: 13,
    color: colors.text(),
  },
  valueSection: {
    backgroundColor: colors.surface(),
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border(),
  },
  valueLabel: {
    fontFamily: 'DM-Regular',
    fontSize: 12,
    color: colors.muted(),
  },
  valueAmount: {
    fontFamily: 'Playfair-Bold',
    fontSize: 24,
    color: colors.text(),
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionBtn: {
    flex: 1,
  },
});