import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function StreakBadge({ streak, size = 'medium' }) {
  const isLarge = size === 'large';
  const iconSize = isLarge ? 32 : 20;
  const fontSize = isLarge ? 24 : 16;

  return (
    <View style={[styles.container, isLarge && styles.containerLarge]}>
      <MaterialCommunityIcons
        name="fire"
        size={iconSize}
        color={streak > 0 ? colors.streak : colors.disabled}
      />
      <Text style={[styles.text, { fontSize }, streak === 0 && styles.inactive]}>
        {streak}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  containerLarge: {
    gap: 8,
  },
  text: {
    fontWeight: '700',
    color: colors.streak,
  },
  inactive: {
    color: colors.disabled,
  },
});
