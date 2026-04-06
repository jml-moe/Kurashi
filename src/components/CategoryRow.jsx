import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../assets/theme';
import {
  Laptop,
  BookOpen,
  Shirt,
  Star,
  FileText,
  Gem,
} from 'lucide-react-native';

// Daftar kategori preset beserta ikon masing-masing
const categories = [
  { name: 'Semua', icon: null },
  { name: 'Elektronik', icon: Laptop },
  { name: 'Buku', icon: BookOpen },
  { name: 'Pakaian', icon: Shirt },
  { name: 'Koleksi', icon: Star },
  { name: 'Dokumen', icon: FileText },
  { name: 'Lainnya', icon: Gem },
];

// CategoryRow — chip kategori; selectedCategory & onSelectCategory dari parent (state di KurashiHome)
export default function CategoryRow({ selectedCategory, onSelectCategory }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>Kategori</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((cat) => (
          <CategoryChip
            key={cat.name}
            cat={cat}
            isSelected={cat.name === selectedCategory}
            onSelect={onSelectCategory}
          />
        ))}
      </ScrollView>
    </View>
  );
}

// CategoryChip — satu chip; memanggil onSelect saat ditekan untuk mengubah filter di parent
function CategoryChip({ cat, isSelected, onSelect }) {
  const Icon = cat.icon;
  return (
    <TouchableOpacity
      style={[styles.chip, isSelected && styles.chipActive]}
      activeOpacity={0.7}
      onPress={() => onSelect(cat.name)}
    >
      {Icon && (
        <Icon
          size={14}
          color={isSelected ? colors.white() : colors.primary()}
        />
      )}
      <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
        {cat.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingTop: 8,
    paddingBottom: 4,
  },
  sectionTitle: {
    fontFamily: 'Playfair-SemiBold',
    fontSize: 18,
    color: colors.text(),
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  scrollContent: {
    paddingHorizontal: 24,
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.surface(),
    borderWidth: 1,
    borderColor: colors.border(),
  },
  chipActive: {
    backgroundColor: colors.primary(),
    borderColor: colors.primary(),
  },
  chipText: {
    fontFamily: 'DM-Medium',
    fontSize: 13,
    color: colors.text(),
  },
  chipTextActive: {
    color: colors.white(),
  },
});
