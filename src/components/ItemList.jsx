import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { colors } from "../../assets/theme";
import { Calendar, Tag, CircleDot } from "lucide-react-native";

// Data dummy barang koleksi — mewakili inventaris personal pengguna
const inventoryItems = [
  {
    id: 1,
    name: "MacBook Air M2",
    category: "Elektronik",
    condition: "Baik",
    origin: "Beli",
    date: "15 Jan 2024",
    value: "Rp 18.500.000",
    status: "Dimiliki",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
  },
  {
    id: 2,
    name: "Kamera Canon EOS R50",
    category: "Elektronik",
    condition: "Baru",
    origin: "Hadiah",
    date: "28 Des 2024",
    value: "Rp 12.000.000",
    status: "Dipinjamkan",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80",
  },
  {
    id: 3,
    name: "Jaket Kulit Vintage",
    category: "Pakaian",
    condition: "Perlu Perawatan",
    origin: "Warisan",
    date: "10 Jul 2020",
    value: "Rp 1.200.000",
    status: "Dimiliki",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80",
  },
  {
    id: 4,
    name: "Jam Tangan Seiko Presage",
    category: "Koleksi",
    condition: "Baik",
    origin: "Beli",
    date: "22 Sep 2023",
    value: "Rp 5.800.000",
    status: "Dimiliki",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80",
  },
  {
    id: 5,
    name: "Sepatu Nike Air Jordan 1",
    category: "Pakaian",
    condition: "Baru",
    origin: "Beli",
    date: "05 Nov 2024",
    value: "Rp 3.200.000",
    status: "Dijual",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
  },
];

// Pemetaan warna badge berdasarkan kondisi barang — mengembalikan { solid, faded }
function getConditionColor(condition) {
  if (condition === "Baru")
    return { solid: colors.primary(), faded: colors.primary(0.1) };
  if (condition === "Baik")
    return { solid: colors.accent(), faded: colors.accent(0.1) };
  return { solid: "rgba(217, 119, 6, 1)", faded: "rgba(217, 119, 6, 0.1)" };
}

// ItemList — menampilkan seluruh daftar barang koleksi dalam layout vertikal
export default function ItemList() {
  return (
    <View style={styles.wrapper}>
      <View style={styles.titleRow}>
        <Text style={styles.sectionTitle}>Barang Terbaru</Text>
        <Text style={styles.seeAll}>Lihat semua</Text>
      </View>
      <View style={styles.list}>
        {inventoryItems.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </View>
    </View>
  );
}

// ItemCard — kartu individual barang yang menampilkan gambar, nama, kategori, kondisi, tanggal, dan estimasi nilai
function ItemCard({ item }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardBody}>
        <View style={styles.cardTop}>
          <View style={styles.cardInfo}>
            <Text style={styles.cardCategory}>{item.category}</Text>
            <Text style={styles.cardName} numberOfLines={1}>
              {item.name}
            </Text>
          </View>
          {/* Badge kondisi barang dengan warna sesuai tingkat kondisi */}
          <View
            style={[
              styles.conditionBadge,
              { backgroundColor: getConditionColor(item.condition).faded },
            ]}
          >
            <CircleDot
              size={10}
              color={getConditionColor(item.condition).solid}
            />
            <Text
              style={[
                styles.conditionText,
                { color: getConditionColor(item.condition).solid },
              ]}
            >
              {item.condition}
            </Text>
          </View>
        </View>
        <View style={styles.cardMeta}>
          <View style={styles.metaItem}>
            <Calendar size={11} color={colors.muted()} />
            <Text style={styles.metaText}>{item.date}</Text>
          </View>
          <View style={styles.metaItem}>
            <Tag size={11} color={colors.muted()} />
            <Text style={styles.metaText}>{item.origin}</Text>
          </View>
        </View>
        <View style={styles.cardBottom}>
          <Text style={styles.cardValue}>{item.value}</Text>
          <Text style={styles.cardStatus}>{item.status}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingTop: 20,
    paddingBottom: 32,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: "Playfair-SemiBold",
    fontSize: 18,
    color: colors.text(),
  },
  seeAll: {
    fontFamily: "DM-Medium",
    fontSize: 13,
    color: colors.primary(),
  },
  list: {
    paddingHorizontal: 24,
    gap: 14,
  },
  card: {
    flexDirection: "row",
    backgroundColor: colors.white(),
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border(),
    overflow: "hidden",
  },
  cardImage: {
    width: 100,
    height: 120,
    resizeMode: "cover",
  },
  cardBody: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardInfo: {
    flex: 1,
    marginRight: 8,
    gap: 3,
  },
  cardCategory: {
    fontFamily: "DM-SemiBold",
    fontSize: 10,
    color: colors.primary(),
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardName: {
    fontFamily: "DM-Bold",
    fontSize: 14,
    color: colors.text(),
  },
  conditionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  conditionText: {
    fontFamily: "DM-Medium",
    fontSize: 10,
  },
  cardMeta: {
    flexDirection: "row",
    gap: 14,
    marginTop: 6,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontFamily: "DM-Regular",
    fontSize: 11,
    color: colors.muted(),
  },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  cardValue: {
    fontFamily: "DM-Bold",
    fontSize: 13,
    color: colors.text(),
  },
  cardStatus: {
    fontFamily: "DM-Medium",
    fontSize: 11,
    color: colors.accent(),
  },
});
