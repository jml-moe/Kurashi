import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../../assets/theme";
import { Calendar, Tag, CircleDot } from "lucide-react-native";

// Pemetaan warna badge berdasarkan kondisi barang — mengembalikan { solid, faded }
function getConditionColor(condition) {
  if (condition === "Baru")
    return { solid: colors.primary(), faded: colors.primary(0.1) };
  if (condition === "Baik")
    return { solid: colors.accent(), faded: colors.accent(0.1) };
  return { solid: "rgba(217, 119, 6, 1)", faded: "rgba(217, 119, 6, 0.1)" };
}

// ItemList — menerima items dari parent (sudah difilter); hanya bertanggung jawab merender daftar
export default function ItemList({ items, onPressItem }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.titleRow}>
        <Text style={styles.sectionTitle}>Barang Terbaru</Text>
        <Text style={styles.seeAll}>Lihat semua</Text>
      </View>
      <View style={styles.list}>
        {items.map((item) => (
          <ItemCard key={item.id} item={item} onPress={onPressItem} />
        ))}
      </View>
    </View>
  );
}

function ItemCard({ item, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => onPress?.(item)}
    >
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
    </TouchableOpacity>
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
