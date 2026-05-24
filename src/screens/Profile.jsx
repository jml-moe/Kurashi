import React, { useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../../assets/theme';
import {
  ArrowLeft,
  Package,
  Layers,
  Wallet,
  Settings,
  Bell,
  Info,
  LogOut,
  ChevronRight,
} from 'lucide-react-native';
import { getItems } from '../utils/api';

const MENU_ITEMS = [
  { label: 'Pengaturan', icon: Settings },
  { label: 'Notifikasi', icon: Bell },
  { label: 'Tentang Aplikasi', icon: Info },
  { label: 'Keluar', icon: LogOut, danger: true },
];

export default function Profile({ navigation }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      const res = await getItems();
      setItems(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { fetchStats(); }, [fetchStats]));

  const stats = useMemo(() => {
    const totalValue = items.reduce((sum, item) => {
      const num = parseInt((item.value || '').replace(/[^0-9]/g, ''), 10);
      return sum + (isNaN(num) ? 0 : num);
    }, 0);

    const categories = new Set(items.map((i) => i.category).filter(Boolean));

    return [
      { label: 'Total Barang', value: loading ? '...' : items.length, icon: Package },
      { label: 'Kategori', value: loading ? '...' : categories.size, icon: Layers },
      {
        label: 'Total Nilai',
        value: loading ? '...' : `${(totalValue / 1_000_000).toFixed(1)} jt`,
        icon: Wallet,
      },
    ];
  }, [items, loading]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background()} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <ArrowLeft size={20} color={colors.text()} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profil</Text>
          <View style={styles.backBtn} />
        </View>

        {/* Avatar + nama — center alignment (alignItems: center) */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>K</Text>
          </View>
          <Text style={styles.userName}>Kurashi User</Text>
          <Text style={styles.userEmail}>user@kurashi.app</Text>
        </View>

        {/* Stats grid — 3 kolom sejajar (flexDirection: row, flex: 1 tiap card) */}
        <View style={styles.statsRow}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <View key={stat.label} style={styles.statCard}>
                <Icon size={18} color={colors.primary()} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            );
          })}
        </View>

        {/* Menu list — vertical column layout */}
        <View style={styles.menuSection}>
          <Text style={styles.menuTitle}>Pengaturan</Text>
          <View style={styles.menuList}>
            {MENU_ITEMS.map((menuItem, index) => {
              const Icon = menuItem.icon;
              const isLast = index === MENU_ITEMS.length - 1;
              return (
                <TouchableOpacity
                  key={menuItem.label}
                  style={[styles.menuRow, !isLast && styles.menuRowBorder]}
                  activeOpacity={0.6}
                >
                  <View style={styles.menuLeft}>
                    <View
                      style={[
                        styles.menuIcon,
                        menuItem.danger && styles.menuIconDanger,
                      ]}
                    >
                      <Icon
                        size={18}
                        color={menuItem.danger ? 'rgba(220, 38, 38, 1)' : colors.primary()}
                      />
                    </View>
                    <Text
                      style={[
                        styles.menuLabel,
                        menuItem.danger && styles.menuLabelDanger,
                      ]}
                    >
                      {menuItem.label}
                    </Text>
                  </View>
                  <ChevronRight size={18} color={colors.muted()} />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <Text style={styles.version}>Kurashi v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background(),
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surface(),
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: 'Playfair-SemiBold',
    fontSize: 18,
    color: colors.text(),
  },
  avatarSection: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 24,
    gap: 6,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary(),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  avatarText: {
    fontFamily: 'Playfair-Bold',
    fontSize: 32,
    color: colors.white(),
  },
  userName: {
    fontFamily: 'Playfair-SemiBold',
    fontSize: 22,
    color: colors.text(),
  },
  userEmail: {
    fontFamily: 'DM-Regular',
    fontSize: 13,
    color: colors.muted(),
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface(),
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border(),
  },
  statValue: {
    fontFamily: 'DM-Bold',
    fontSize: 20,
    color: colors.text(),
  },
  statLabel: {
    fontFamily: 'DM-Regular',
    fontSize: 11,
    color: colors.muted(),
    textAlign: 'center',
  },
  menuSection: {
    paddingHorizontal: 24,
    gap: 12,
  },
  menuTitle: {
    fontFamily: 'Playfair-SemiBold',
    fontSize: 18,
    color: colors.text(),
  },
  menuList: {
    backgroundColor: colors.white(),
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border(),
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  menuRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border(),
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary(0.08),
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconDanger: {
    backgroundColor: 'rgba(220, 38, 38, 0.08)',
  },
  menuLabel: {
    fontFamily: 'DM-Medium',
    fontSize: 14,
    color: colors.text(),
  },
  menuLabelDanger: {
    color: 'rgba(220, 38, 38, 1)',
  },
  version: {
    fontFamily: 'DM-Regular',
    fontSize: 12,
    color: colors.muted(),
    textAlign: 'center',
    marginTop: 28,
  },
});
