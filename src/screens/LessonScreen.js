import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import VocabCard from '../components/VocabCard';
import ProgressBar from '../components/ProgressBar';
import lessons from '../data/lessons';
import { getInitialWordProgress } from '../utils/spacedRepetition';
import colors from '../theme/colors';

export default function LessonScreen({ route, navigation }) {
  const { lessonId } = route.params;
  const lesson = lessons.find(l => l.id === lessonId);
  const { state, dispatch } = useAppContext();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text>Lesson not found</Text>
      </View>
    );
  }

  const words = lesson.words;
  const progress = (currentIndex + 1) / words.length;
  const currentWord = words[currentIndex];
  const isLastWord = currentIndex === words.length - 1;

  function handleGotIt() {
    if (!state.wordProgress[currentWord.id]) {
      dispatch({
        type: 'UPDATE_WORD_PROGRESS',
        payload: { wordId: currentWord.id, progress: getInitialWordProgress() },
      });
    }
    advance();
  }

  function handleStillLearning() {
    advance();
  }

  function advance() {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Lesson complete, go to quiz
      navigation.replace('Quiz', { lessonId });
    }
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <ProgressBar progress={progress} height={8} />
        </View>
        <Text style={styles.counter}>
          {currentIndex + 1}/{words.length}
        </Text>
      </View>

      {/* Lesson Title */}
      <Text style={styles.title}>{lesson.title}</Text>

      {/* Current Vocab Card */}
      <ScrollView style={styles.cardArea} contentContainerStyle={styles.cardContent}>
        <VocabCard word={currentWord} />
      </ScrollView>

      {/* Navigation Arrows */}
      <View style={styles.navRow}>
        <TouchableOpacity
          style={[styles.navBtn, currentIndex === 0 && styles.navBtnDisabled]}
          onPress={() => setCurrentIndex(currentIndex - 1)}
          disabled={currentIndex === 0}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name="chevron-left"
            size={28}
            color={currentIndex === 0 ? colors.disabled : colors.textSecondary}
          />
        </TouchableOpacity>
        <Text style={styles.navCounter}>
          {currentIndex + 1} of {words.length}
        </Text>
        <TouchableOpacity
          style={[styles.navBtn, currentIndex === words.length - 1 && styles.navBtnDisabled]}
          onPress={() => setCurrentIndex(currentIndex + 1)}
          disabled={currentIndex === words.length - 1}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name="chevron-right"
            size={28}
            color={currentIndex === words.length - 1 ? colors.disabled : colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.stillLearningBtn]}
          onPress={handleStillLearning}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="refresh" size={20} color={colors.accent} />
          <Text style={styles.stillLearningText}>Still Learning</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.gotItBtn]}
          onPress={handleGotIt}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name={isLastWord ? 'arrow-right-circle' : 'check'}
            size={20}
            color={colors.textLight}
          />
          <Text style={styles.gotItText}>
            {isLastWord ? 'Start Quiz' : 'Got It'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 12,
  },
  backBtn: {
    padding: 4,
  },
  progressContainer: {
    flex: 1,
  },
  counter: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    minWidth: 40,
    textAlign: 'right',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginVertical: 12,
  },
  cardArea: {
    flex: 1,
  },
  cardContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
    gap: 16,
  },
  navBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  navBtnDisabled: {
    opacity: 0.4,
    shadowOpacity: 0,
    elevation: 0,
  },
  navCounter: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 14,
    gap: 8,
  },
  stillLearningBtn: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.accent,
  },
  stillLearningText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.accent,
  },
  gotItBtn: {
    backgroundColor: colors.primary,
  },
  gotItText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textLight,
  },
});
