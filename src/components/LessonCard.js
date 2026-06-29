import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ProgressBar from './ProgressBar';
import colors from '../theme/colors';

export default function LessonCard({ lesson, progress, isLocked, isCompleted, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, isLocked && styles.locked, isCompleted && styles.completed]}
      onPress={onPress}
      disabled={isLocked}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, isLocked && styles.iconLocked, isCompleted && styles.iconCompleted]}>
        {isLocked ? (
          <MaterialCommunityIcons name="lock" size={28} color={colors.disabled} />
        ) : (
          <MaterialCommunityIcons
            name={lesson.icon}
            size={28}
            color={isCompleted ? colors.textLight : colors.primary}
          />
        )}
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, isLocked && styles.lockedText]}>
          {lesson.title}
        </Text>
        <Text style={[styles.description, isLocked && styles.lockedText]} numberOfLines={1}>
          {lesson.description}
        </Text>
        {!isLocked && (
          <View style={styles.progressRow}>
            <ProgressBar
              progress={progress}
              height={6}
              color={isCompleted ? colors.primaryDark : colors.primary}
            />
            <Text style={styles.progressText}>
              {Math.round(progress * 100)}%
            </Text>
          </View>
        )}
      </View>
      {isCompleted && (
        <MaterialCommunityIcons name="check-circle" size={24} color={colors.primaryDark} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  locked: {
    opacity: 0.5,
  },
  completed: {
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  iconLocked: {
    backgroundColor: colors.border,
  },
  iconCompleted: {
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  description: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  lockedText: {
    color: colors.disabled,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    minWidth: 35,
  },
});
