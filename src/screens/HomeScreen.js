import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import StreakBadge from '../components/StreakBadge';
import XPBadge from '../components/XPBadge';
import ProgressBar from '../components/ProgressBar';
import lessons from '../data/lessons';
import { getDueWords } from '../utils/spacedRepetition';
import colors from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const { state } = useAppContext();

  const nextLesson = lessons.find(l => !state.completedLessons.includes(l.id));
  const dueWords = getDueWords(state.wordProgress);
  const dailyRatio = state.dailyGoal > 0 ? state.dailyProgress / state.dailyGoal : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Dzidza Shona</Text>
      <Text style={styles.subtitle}>Learn to speak Shona</Text>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <StreakBadge streak={state.streak} size="large" />
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
        <View style={styles.statBox}>
          <XPBadge xp={state.xp} size="large" />
          <Text style={styles.statLabel}>Total XP</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.levelNumber}>Lvl {state.level}</Text>
          <Text style={styles.statLabel}>Level</Text>
        </View>
      </View>

      {/* Daily Goal */}
      <View style={styles.dailyGoalCard}>
        <View style={styles.dailyGoalHeader}>
          <MaterialCommunityIcons name="target" size={22} color={colors.accent} />
          <Text style={styles.dailyGoalTitle}>Daily Goal</Text>
          <Text style={styles.dailyGoalCount}>
            {state.dailyProgress}/{state.dailyGoal}
          </Text>
        </View>
        <ProgressBar
          progress={Math.min(dailyRatio, 1)}
          height={10}
          color={dailyRatio >= 1 ? colors.success : colors.accent}
        />
        {dailyRatio >= 1 && (
          <Text style={styles.goalComplete}>Daily goal reached!</Text>
        )}
      </View>

      {/* Continue Lesson */}
      {nextLesson && (
        <TouchableOpacity
          style={styles.continueCard}
          onPress={() => navigation.navigate('LessonsTab', {
            screen: 'LessonDetail',
            params: { lessonId: nextLesson.id },
          })}
          activeOpacity={0.8}
        >
          <View style={styles.continueIcon}>
            <MaterialCommunityIcons name="play-circle" size={40} color={colors.textLight} />
          </View>
          <View style={styles.continueContent}>
            <Text style={styles.continueLabel}>Continue Learning</Text>
            <Text style={styles.continueTitle}>{nextLesson.title}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={28} color={colors.textLight} />
        </TouchableOpacity>
      )}

      {/* Review Button */}
      {dueWords.length > 0 && (
        <TouchableOpacity
          style={styles.reviewCard}
          onPress={() => navigation.navigate('ReviewTab')}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="cards" size={28} color={colors.accent} />
          <View style={styles.reviewContent}>
            <Text style={styles.reviewTitle}>Review Words</Text>
            <Text style={styles.reviewCount}>{dueWords.length} words due</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={28} color={colors.accent} />
        </TouchableOpacity>
      )}

      {/* Quick Stats */}
      <View style={styles.quickStats}>
        <View style={styles.quickStat}>
          <MaterialCommunityIcons name="book-check" size={24} color={colors.primary} />
          <Text style={styles.quickStatNumber}>{state.completedLessons.length}</Text>
          <Text style={styles.quickStatLabel}>Lessons Done</Text>
        </View>
        <View style={styles.quickStat}>
          <MaterialCommunityIcons name="translate" size={24} color={colors.blue} />
          <Text style={styles.quickStatNumber}>{Object.keys(state.wordProgress).length}</Text>
          <Text style={styles.quickStatLabel}>Words Learned</Text>
        </View>
        <View style={styles.quickStat}>
          <MaterialCommunityIcons name="trophy" size={24} color={colors.gold} />
          <Text style={styles.quickStatNumber}>{state.achievements.length}</Text>
          <Text style={styles.quickStatLabel}>Achievements</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statBox: {
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  levelNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.blue,
  },
  dailyGoalCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  dailyGoalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  dailyGoalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  dailyGoalCount: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.accent,
  },
  goalComplete: {
    fontSize: 13,
    color: colors.success,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  continueCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  continueIcon: {
    marginRight: 14,
  },
  continueContent: {
    flex: 1,
  },
  continueLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  continueTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textLight,
  },
  reviewCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: colors.accent,
  },
  reviewContent: {
    flex: 1,
    marginLeft: 12,
  },
  reviewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  reviewCount: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  quickStat: {
    alignItems: 'center',
    gap: 4,
  },
  quickStatNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  quickStatLabel: {
    fontSize: 11,
    color: colors.textSecondary,
  },
});
