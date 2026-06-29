import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function QuizCard({ question, options, selectedIndex, correctIndex, onSelect, disabled }) {
  return (
    <View style={styles.card}>
      <Text style={styles.question}>{question}</Text>
      <View style={styles.options}>
        {options.map((option, index) => {
          let optionStyle = styles.option;
          let textStyle = styles.optionText;

          if (selectedIndex !== null) {
            if (index === correctIndex) {
              optionStyle = [styles.option, styles.correct];
              textStyle = [styles.optionText, styles.correctText];
            } else if (index === selectedIndex && selectedIndex !== correctIndex) {
              optionStyle = [styles.option, styles.wrong];
              textStyle = [styles.optionText, styles.wrongText];
            }
          }

          return (
            <TouchableOpacity
              key={index}
              style={optionStyle}
              onPress={() => onSelect(index)}
              disabled={disabled}
              activeOpacity={0.7}
            >
              <Text style={styles.optionLetter}>
                {String.fromCharCode(65 + index)}
              </Text>
              <Text style={textStyle}>{option}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  question: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  options: {
    gap: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  optionLetter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.background,
    textAlign: 'center',
    lineHeight: 28,
    fontSize: 14,
    fontWeight: '700',
    color: colors.textSecondary,
    marginRight: 12,
    overflow: 'hidden',
  },
  optionText: {
    fontSize: 16,
    color: colors.text,
    flex: 1,
  },
  correct: {
    borderColor: colors.success,
    backgroundColor: '#E8F5E9',
  },
  correctText: {
    color: colors.success,
    fontWeight: '600',
  },
  wrong: {
    borderColor: colors.red,
    backgroundColor: colors.redLight,
  },
  wrongText: {
    color: colors.red,
    fontWeight: '600',
  },
});
