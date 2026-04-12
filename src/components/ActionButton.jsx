import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../../assets/theme';

export default function ActionButton({
  label,
  onPress,
  variant = 'primary',
  icon: Icon,
  style,
}) {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      style={[
        styles.base,
        isPrimary ? styles.primary : styles.outline,
        style,
      ]}
      activeOpacity={0.7}
      onPress={onPress}
    >
      {Icon && (
        <Icon
          size={18}
          color={isPrimary ? colors.white() : colors.primary()}
        />
      )}
      <Text style={[styles.text, isPrimary ? styles.textPrimary : styles.textOutline]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  primary: {
    backgroundColor: colors.primary(),
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.border(),
  },
  text: {
    fontFamily: 'DM-SemiBold',
    fontSize: 14,
  },
  textPrimary: {
    color: colors.white(),
  },
  textOutline: {
    color: colors.text(),
  },
});
