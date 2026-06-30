import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { saveState, loadState, clearState } from '../utils/storage';
import { achievements as allAchievements } from '../data/lessons';

const AppContext = createContext();

const initialState = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: null,
  dailyGoal: 3,
  dailyProgress: 0,
  completedLessons: [],
  quizScores: {},
  wordProgress: {},
  achievements: [],
  hearts: 3,
  loaded: false,
};

function getToday() {
  return new Date().toISOString().split('T')[0];
}

function calculateStreak(lastActiveDate, currentStreak) {
  const today = getToday();
  if (!lastActiveDate) return 1;
  if (lastActiveDate === today) return currentStreak;

  const last = new Date(lastActiveDate);
  const now = new Date(today);
  const diffMs = now - last;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return currentStreak + 1;
  if (diffDays === 0) return currentStreak;
  return 1; // streak broken
}

function checkAchievements(state) {
  const newAchievements = [...state.achievements];
  const earned = new Set(newAchievements);

  // First lesson
  if (state.completedLessons.length >= 1 && !earned.has('first_lesson')) {
    newAchievements.push('first_lesson');
  }

  // Streaks
  if (state.streak >= 3 && !earned.has('streak_3')) newAchievements.push('streak_3');
  if (state.streak >= 7 && !earned.has('streak_7')) newAchievements.push('streak_7');
  if (state.streak >= 30 && !earned.has('streak_30')) newAchievements.push('streak_30');

  // XP
  if (state.xp >= 100 && !earned.has('xp_100')) newAchievements.push('xp_100');
  if (state.xp >= 500 && !earned.has('xp_500')) newAchievements.push('xp_500');
  if (state.xp >= 1000 && !earned.has('xp_1000')) newAchievements.push('xp_1000');
  if (state.xp >= 2000 && !earned.has('xp_2000')) newAchievements.push('xp_2000');

  // Words learned
  const wordsLearned = Object.keys(state.wordProgress).length;
  if (wordsLearned >= 10 && !earned.has('words_10')) newAchievements.push('words_10');
  if (wordsLearned >= 50 && !earned.has('words_50')) newAchievements.push('words_50');
  if (wordsLearned >= 100 && !earned.has('words_100')) newAchievements.push('words_100');
  if (wordsLearned >= 150 && !earned.has('words_150')) newAchievements.push('words_150');
  if (wordsLearned >= 200 && !earned.has('words_200')) newAchievements.push('words_200');
  if (wordsLearned >= 250 && !earned.has('words_250')) newAchievements.push('words_250');
  if (wordsLearned >= 300 && !earned.has('words_300')) newAchievements.push('words_300');

  // Perfect quiz
  const hasPerf = Object.values(state.quizScores).some(s => s === 100);
  if (hasPerf && !earned.has('perfect_quiz')) newAchievements.push('perfect_quiz');

  // All lessons
  if (state.completedLessons.length >= 15 && !earned.has('all_lessons')) {
    newAchievements.push('all_lessons');
  }

  return newAchievements;
}

function reducer(state, action) {
  let newState;

  switch (action.type) {
    case 'LOAD_STATE':
      return { ...action.payload, loaded: true };

    case 'COMPLETE_LESSON': {
      const { lessonId } = action.payload;
      const completed = state.completedLessons.includes(lessonId)
        ? state.completedLessons
        : [...state.completedLessons, lessonId];
      const today = getToday();
      const streak = calculateStreak(state.lastActiveDate, state.streak);
      const dailyProgress = state.lastActiveDate === today
        ? state.dailyProgress + 1
        : 1;
      newState = {
        ...state,
        completedLessons: completed,
        streak,
        lastActiveDate: today,
        dailyProgress,
      };
      newState.achievements = checkAchievements(newState);
      return newState;
    }

    case 'RECORD_QUIZ_SCORE': {
      const { lessonId, score, xpEarned } = action.payload;
      const prevBest = state.quizScores[lessonId] || 0;
      const newXp = state.xp + xpEarned;
      newState = {
        ...state,
        quizScores: {
          ...state.quizScores,
          [lessonId]: Math.max(prevBest, score),
        },
        xp: newXp,
        level: Math.floor(newXp / 100) + 1,
      };
      newState.achievements = checkAchievements(newState);
      return newState;
    }

    case 'UPDATE_WORD_PROGRESS': {
      const { wordId, progress } = action.payload;
      newState = {
        ...state,
        wordProgress: {
          ...state.wordProgress,
          [wordId]: progress,
        },
      };
      newState.achievements = checkAchievements(newState);
      return newState;
    }

    case 'COMPLETE_REVIEW': {
      const today = getToday();
      const streak = calculateStreak(state.lastActiveDate, state.streak);
      const xp = state.xp + 20;
      const dailyProgress = state.lastActiveDate === today
        ? state.dailyProgress + 1
        : 1;
      newState = {
        ...state,
        xp,
        level: Math.floor(xp / 100) + 1,
        streak,
        lastActiveDate: today,
        dailyProgress,
      };
      newState.achievements = checkAchievements(newState);
      return newState;
    }

    case 'SET_HEARTS':
      return { ...state, hearts: action.payload };

    case 'SET_DAILY_GOAL':
      return { ...state, dailyGoal: action.payload };

    case 'RESET_PROGRESS':
      return { ...initialState, loaded: true };

    case 'CHECK_STREAK': {
      const today = getToday();
      if (state.lastActiveDate && state.lastActiveDate !== today) {
        const last = new Date(state.lastActiveDate);
        const now = new Date(today);
        const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24));
        if (diffDays > 1) {
          return { ...state, streak: 0 };
        }
      }
      // Reset daily progress if it's a new day
      if (state.lastActiveDate !== today) {
        return { ...state, dailyProgress: 0 };
      }
      return state;
    }

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load saved state on mount
  useEffect(() => {
    (async () => {
      const saved = await loadState();
      if (saved) {
        dispatch({ type: 'LOAD_STATE', payload: saved });
      } else {
        dispatch({ type: 'LOAD_STATE', payload: initialState });
      }
    })();
  }, []);

  // Auto-save on state change
  useEffect(() => {
    if (state.loaded) {
      const { loaded, ...toSave } = state;
      saveState(toSave);
    }
  }, [state]);

  // Check streak on load
  useEffect(() => {
    if (state.loaded) {
      dispatch({ type: 'CHECK_STREAK' });
    }
  }, [state.loaded]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
