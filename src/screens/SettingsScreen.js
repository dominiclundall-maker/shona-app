import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { clearState } from '../utils/storage';
import colors from '../theme/colors';

export default function SettingsScreen({ navigation }) {
  const { state, dispatch } = useAppContext();
  const { state: authState, signOut } = useAuth();
  const goalOptions = [1, 3, 5];

  function handleSetGoal(goal) {
    dispatch({ type: 'SET_DAILY_GOAL', payload: goal });
  }

  function handleReset() {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all your progress? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await clearState();
            dispatch({ type: 'RESET_PROGRESS' });
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      {/* Account */}
      <Text style={styles.sectionTitle}>Account</Text>
      <View style={styles.accountCard}>
        <MaterialCommunityIcons name="account-circle" size={24} color={colors.primary} />
        <Text style={styles.accountEmail} numberOfLines={1}>
          {authState.user?.email}
        </Text>
      </View>
      <TouchableOpacity style={styles.signOutBtn} onPress={signOut} activeOpacity={0.7}>
        <MaterialCommunityIcons name="logout" size={22} color={colors.primary} />
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>

      {/* Daily Goal */}
      <Text style={styles.sectionTitle}>Daily Lesson Goal</Text>
      <View style={styles.goalRow}>
        {goalOptions.map(g => (
          <TouchableOpacity
            key={g}
            style={[styles.goalBtn, state.dailyGoal === g && styles.goalBtnActive]}
            onPress={() => handleSetGoal(g)}
            activeOpacity={0.7}
          >
            <Text style={[styles.goalBtnNumber, state.dailyGoal === g && styles.goalBtnNumberActive]}>
              {g}
            </Text>
            <Text style={[styles.goalBtnLabel, state.dailyGoal === g && styles.goalBtnLabelActive]}>
              {g === 1 ? 'Casual' : g === 3 ? 'Regular' : 'Intense'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Reset */}
      <TouchableOpacity style={styles.resetBtn} onPress={handleReset} activeOpacity={0.7}>
        <MaterialCommunityIcons name="delete" size={22} color={colors.red} />
        <Text style={styles.resetText}>Reset All Progress</Text>
      </TouchableOpacity>

      {/* App Info */}
      <View style={styles.appInfo}>
        <Text style={styles.appName}>Dzidza Shona</Text>
        <Text style={styles.appVersion}>Version 1.0.0</Text>
        <Text style={styles.appDesc}>
          Learn to speak Shona with structured lessons, quizzes, and spaced repetition.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  accountEmail: {
    fontSize: 15,
    color: colors.text,
    flex: 1,
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 32,
  },
  signOutText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
  goalRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 32,
  },
  goalBtn: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  goalBtnActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  goalBtnNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textSecondary,
  },
  goalBtnNumberActive: {
    color: colors.primary,
  },
  goalBtnLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  goalBtnLabelActive: {
    color: colors.primaryDark,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.redLight,
    marginBottom: 32,
  },
  resetText: {
    fontSize: 16,
    color: colors.red,
    fontWeight: '600',
  },
  appInfo: {
    alignItems: 'center',
    paddingTop: 16,
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  appVersion: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  appDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
  },
});
