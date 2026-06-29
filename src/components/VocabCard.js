import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function VocabCard({ word }) {
  return (
    <View style={styles.card}>
      <Text style={styles.shona}>{word.shona}</Text>
      <Text style={styles.phonetic}>/{word.phonetic}/</Text>
      <View style={styles.divider} />
      <Text style={styles.english}>{word.english}</Text>
      {word.example && (
        <View style={styles.exampleBox}>
          <Text style={styles.exampleLabel}>Example:</Text>
          <Text style={styles.exampleShona}>{word.example.shona}</Text>
          <Text style={styles.exampleEnglish}>{word.example.english}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  shona: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
  },
  phonetic: {
    fontSize: 18,
    color: colors.textSecondary,
    marginTop: 4,
    fontStyle: 'italic',
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: colors.border,
    marginVertical: 16,
  },
  english: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  exampleBox: {
    marginTop: 16,
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    padding: 12,
    width: '100%',
  },
  exampleLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primaryDark,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  exampleShona: {
    fontSize: 16,
    color: colors.primaryDark,
    fontWeight: '600',
  },
  exampleEnglish: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
