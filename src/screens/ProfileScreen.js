import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import ProgressBar from '../components/ProgressBar';
import { achievements as allAchievements } from '../data/lessons';
import colors from '../theme/colors';

export default function ProfileScreen({ navigation }) {
  const { state } = useAppContext();

  const xpToNext = 100 - (state.xp % 100);
  const levelProgress = (state.xp % 100) / 100;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <MaterialCommunityIcons name="account" size={48} color={colors.textLight} />
        </View>
        <Text style={styles.levelText}>Level {state.level}</Text>
        <View style={styles.levelBar}>
          <ProgressBar progress={levelProgress} height={8} color={colors.xp} />
        </View>
        <Text style={styles.xpToNext}>{xpToNext} XP to Level {state.level + 1}</Text>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="star-four-points" size={28} color={colors.xp} />
          <Text style={styles.statValue}>{state.xp}</Text>
          <Text style={styles.statLabel}>Total XP</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="fire" size={28} color={colors.streak} />
          <Text style={styles.statValue}>{state.streak}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="book-check" size={28} color={colors.primary} />
          <Text style={styles.statValue}>{state.completedLessons.length}</Text>
          <Text style={styles.statLabel}>Lessons</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="translate" size={28} color={colors.blue} />
          <Text style={styles.statValue}>{Object.keys(state.wordProgress).length}</Text>
          <Text style={styles.statLabel}>Words</Text>
        </View>
      </View>

      {/* Achievements */}
      <Text style={styles.sectionTitle}>Achievements</Text>
      <View style={styles.achievementsList}>
        {allAchievements.map(ach => {
          const unlocked = state.achievements.includes(ach.id);
          return (
            <View
              key={ach.id}
              style={[styles.achievementCard, !unlocked && styles.achievementLocked]}
            >
              <View style={[styles.achievementIcon, unlocked && styles.achievementIconUnlocked]}>
                <MaterialCommunityIcons
                  name={ach.icon}
                  size={24}
                  color={unlocked ? colors.gold : colors.disabled}
                />
              </View>
              <View style={styles.achievementContent}>
                <Text style={[styles.achievementTitle, !unlocked && styles.lockedText]}>
                  {ach.title}
                </Text>
                <Text style={styles.achievementDesc}>{ach.description}</Text>
              </View>
              {unlocked && (
                <MaterialCommunityIcons name="check-circle" size={20} color={colors.success} />
              )}
            </View>
          );
        })}
      </View>

      {/* Settings Link */}
      <View style={styles.settingsLink}>
        <Text
          style={styles.settingsText}
          onPress={() => navigation.navigate('Settings')}
        >
          Settings
        </Text>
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
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  levelText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  levelBar: {
    width: '60%',
    marginTop: 8,
  },
  xpToNext: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  achievementsList: {
    gap: 8,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  achievementIconUnlocked: {
    backgroundColor: '#FFF8E1',
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  lockedText: {
    color: colors.disabled,
  },
  achievementDesc: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 1,
  },
  settingsLink: {
    alignItems: 'center',
    marginTop: 24,
  },
  settingsText: {
    fontSize: 16,
    color: colors.blue,
    fontWeight: '600',
  },
});
