import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function XPBadge({ xp, size = 'medium' }) {
  const isLarge = size === 'large';
  const iconSize = isLarge ? 28 : 18;
  const fontSize = isLarge ? 22 : 14;

  return (
    <View style={[styles.container, isLarge && styles.containerLarge]}>
      <MaterialCommunityIcons name="star-four-points" size={iconSize} color={colors.xp} />
      <Text style={[styles.text, { fontSize }]}>{xp} XP</Text>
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
    gap: 6,
  },
  text: {
    fontWeight: '700',
    color: colors.xp,
  },
});
