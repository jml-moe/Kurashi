import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Animated,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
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
import { supabase } from '../libs/supabase';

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
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    Alert.alert(
      'Hapus Barang',
      `Yakin ingin menghapus "${item.name}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            setDeleting(true);
            try {
              const { error } = await supabase.from('items').delete().eq('id', item.id);
              if (error) throw error;
              navigation.goBack();
            } catch (e) {
              console.error(e);
              Alert.alert('Error', 'Gagal menghapus barang.');
              setDeleting(false);
            }
          },
        },
      ],
    );
  };

  const scrollY = useRef(new Animated.Value(0)).current;
  const diffClampY = Animated.diffClamp(scrollY, 0, 52);
  const headerY = diffClampY.interpolate({
    inputRange: [0, 52],
    outputRange: [0, -52],
  });
  const bottomBarY = diffClampY.interpolate({
    inputRange: [0, 52],
    outputRange: [0, 52],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
      >
        {/* Gambar full-width dengan tombol back absolute */}
        <View style={styles.imageWrapper}>
          <Image source={{ uri: item.image }} style={styles.heroImage} />
          <Animated.View style={[styles.imageOverlay, { paddingTop: insets.top + 8, transform: [{ translateY: headerY }] }]}>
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
          </Animated.View>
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

        </View>
      </Animated.ScrollView>

      {/* Tombol aksi — absolute bottom bar, hides on scroll down */}
      <Animated.View style={[styles.actionRow, { bottom: insets.bottom + 16, transform: [{ translateY: bottomBarY }] }]}>
        <ActionButton
          label="Edit"
          variant="outline"
          icon={Edit3}
          style={styles.actionBtn}
          onPress={() => navigation.navigate('EditItem', { itemId: item.id })}
        />
        <ActionButton
          label="Hapus"
          variant="outline"
          icon={Trash2}
          style={styles.actionBtn}
          onPress={handleDelete}
        />
      </Animated.View>

      {deleting && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.primary()} />
        </View>
      )}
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
    position: 'absolute',
    left: 24,
    right: 24,
    backgroundColor: colors.background(),
    paddingVertical: 12,
  },
  actionBtn: {
    flex: 1,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});