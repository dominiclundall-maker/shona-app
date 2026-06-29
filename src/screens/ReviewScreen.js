import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import VocabCard from '../components/VocabCard';
import ProgressBar from '../components/ProgressBar';
import { getDueWords, updateWordProgress } from '../utils/spacedRepetition';
import { getWordById } from '../data/lessons';
import colors from '../theme/colors';

export default function ReviewScreen({ navigation }) {
  const { state, dispatch } = useAppContext();

  const dueWordIds = useMemo(() => getDueWords(state.wordProgress), [state.wordProgress]);
  const dueWords = useMemo(
    () => dueWordIds.map(id => getWordById(id)).filter(Boolean),
    [dueWordIds]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState(false);

  if (dueWords.length === 0 || completed) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialCommunityIcons
          name={completed ? 'check-circle' : 'cards'}
          size={64}
          color={completed ? colors.success : colors.disabled}
        />
        <Text style={styles.emptyTitle}>
          {completed ? 'Review Complete!' : 'No Words to Review'}
        </Text>
        <Text style={styles.emptySubtitle}>
          {completed
            ? 'Great job reviewing your vocabulary!'
            : 'Complete some lessons to start building your review deck.'}
        </Text>
        {completed && (
          <View style={styles.xpEarned}>
            <MaterialCommunityIcons name="star-four-points" size={20} color={colors.xp} />
            <Text style={styles.xpText}>+20 XP</Text>
          </View>
        )}
      </View>
    );
  }

  const word = dueWords[currentIndex];
  const progress = (currentIndex + 1) / dueWords.length;

  function handleRate(quality) {
    // quality: 0=Hard, 1=Medium, 2=Easy
    const currentProgress = state.wordProgress[word.id];
    const updated = updateWordProgress(currentProgress, quality);

    dispatch({
      type: 'UPDATE_WORD_PROGRESS',
      payload: { wordId: word.id, progress: updated },
    });

    if (currentIndex < dueWords.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    } else {
      dispatch({ type: 'COMPLETE_REVIEW' });
      setCompleted(true);
    }
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Review</Text>
        <Text style={styles.headerCount}>
          {currentIndex + 1}/{dueWords.length}
        </Text>
      </View>
      <View style={styles.progressWrapper}>
        <ProgressBar progress={progress} height={6} />
      </View>

      {/* Card */}
      <View style={styles.cardArea}>
        {!showAnswer ? (
          <TouchableOpacity
            style={styles.flashcard}
            onPress={() => setShowAnswer(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.flashcardShona}>{word.shona}</Text>
            <Text style={styles.flashcardPhonetic}>/{word.phonetic}/</Text>
            <Text style={styles.tapHint}>Tap to reveal answer</Text>
          </TouchableOpacity>
        ) : (
          <View>
            <VocabCard word={word} />
          </View>
        )}
      </View>

      {/* Rating Buttons */}
      {showAnswer && (
        <View style={styles.ratingSection}>
          <Text style={styles.ratingLabel}>How well did you know this?</Text>
          <View style={styles.ratingButtons}>
            <TouchableOpacity
              style={[styles.rateBtn, styles.rateBtnHard]}
              onPress={() => handleRate(0)}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons name="emoticon-sad" size={24} color={colors.red} />
              <Text style={[styles.rateBtnText, { color: colors.red }]}>Hard</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.rateBtn, styles.rateBtnMedium]}
              onPress={() => handleRate(1)}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons name="emoticon-neutral" size={24} color={colors.accent} />
              <Text style={[styles.rateBtnText, { color: colors.accent }]}>Medium</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.rateBtn, styles.rateBtnEasy]}
              onPress={() => handleRate(2)}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons name="emoticon-happy" size={24} color={colors.success} />
              <Text style={[styles.rateBtnText, { color: colors.success }]}>Easy</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  headerCount: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  progressWrapper: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  cardArea: {
    flex: 1,
    justifyContent: 'center',
  },
  flashcard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 40,
    marginHorizontal: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  flashcardShona: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
  },
  flashcardPhonetic: {
    fontSize: 18,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 8,
  },
  tapHint: {
    fontSize: 14,
    color: colors.disabled,
    marginTop: 24,
  },
  ratingSection: {
    padding: 16,
    paddingBottom: 32,
  },
  ratingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 12,
  },
  ratingButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  rateBtn: {
    flex: 1,
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    gap: 4,
    borderWidth: 2,
  },
  rateBtnHard: {
    borderColor: colors.red,
    backgroundColor: colors.redLight,
  },
  rateBtnMedium: {
    borderColor: colors.accent,
    backgroundColor: '#FFF3E0',
  },
  rateBtnEasy: {
    borderColor: colors.success,
    backgroundColor: '#E8F5E9',
  },
  rateBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: colors.background,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
  xpEarned: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 16,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  xpText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.xp,
  },
});
