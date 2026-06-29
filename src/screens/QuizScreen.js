import React, { useState, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import QuizCard from '../components/QuizCard';
import ProgressBar from '../components/ProgressBar';
import lessons, { getAllWords } from '../data/lessons';
import colors from '../theme/colors';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateQuestions(lesson) {
  const allWords = getAllWords();
  const questions = [];

  for (const word of lesson.words) {
    const type = Math.random();
    const distractors = shuffle(allWords.filter(w => w.id !== word.id)).slice(0, 3);

    if (type < 0.33) {
      // Multiple choice: What does X mean?
      const options = shuffle([word.english, ...distractors.map(d => d.english)]);
      questions.push({
        type: 'multiple_choice',
        question: `What does "${word.shona}" mean?`,
        hint: `/${word.phonetic}/`,
        options,
        correctIndex: options.indexOf(word.english),
        wordId: word.id,
      });
    } else if (type < 0.66) {
      // Translation: How do you say X in Shona?
      const options = shuffle([word.shona, ...distractors.map(d => d.shona)]);
      questions.push({
        type: 'translation',
        question: `How do you say "${word.english}" in Shona?`,
        options,
        correctIndex: options.indexOf(word.shona),
        wordId: word.id,
      });
    } else {
      // Fill in blank
      const options = shuffle([word.shona, ...distractors.map(d => d.shona)]);
      questions.push({
        type: 'fill_blank',
        question: `Complete: "___" means "${word.english}"`,
        options,
        correctIndex: options.indexOf(word.shona),
        wordId: word.id,
      });
    }
  }

  return shuffle(questions);
}

export default function QuizScreen({ route, navigation }) {
  const { lessonId } = route.params;
  const lesson = lessons.find(l => l.id === lessonId);
  const { state, dispatch } = useAppContext();

  const questions = useMemo(() => generateQuestions(lesson), [lesson.id]);
  const [currentQ, setCurrentQ] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizDone, setQuizDone] = useState(false);

  // Refs to avoid stale closures in setTimeout callbacks
  const heartsRef = useRef(hearts);
  heartsRef.current = hearts;
  const currentQRef = useRef(currentQ);
  currentQRef.current = currentQ;
  const correctCountRef = useRef(correctCount);
  correctCountRef.current = correctCount;

  if (!lesson) return null;

  const q = questions[currentQ];
  const totalQuestions = questions.length;
  const progress = (currentQ + 1) / totalQuestions;

  function handleSelect(index) {
    if (selectedIndex !== null) return;
    setSelectedIndex(index);

    const isCorrect = index === q.correctIndex;
    if (isCorrect) {
      setCorrectCount(c => c + 1);
    } else {
      setHearts(h => {
        const newH = h - 1;
        if (newH <= 0) {
          setTimeout(() => setShowResult(true), 800);
        }
        return newH;
      });
      if (heartsRef.current - 1 <= 0) return;
    }

    // Auto advance after delay
    setTimeout(() => {
      setCurrentQ(prev => {
        if (prev < totalQuestions - 1) {
          setSelectedIndex(null);
          return prev + 1;
        }
        setShowResult(true);
        return prev;
      });
    }, 800);
  }

  function finishQuiz() {
    const finalCorrect = correctCountRef.current;
    const score = Math.round((finalCorrect / totalQuestions) * 100);
    const passed = score >= 70;
    const isPerfect = finalCorrect === totalQuestions;
    let xpEarned = finalCorrect * 10;
    if (isPerfect) xpEarned += 50;

    dispatch({
      type: 'RECORD_QUIZ_SCORE',
      payload: { lessonId, score, xpEarned },
    });

    if (passed) {
      dispatch({ type: 'COMPLETE_LESSON', payload: { lessonId } });
    }

    setQuizDone(true);
  }

  // Results screen
  if (showResult && !quizDone) {
    const score = Math.round((correctCount / totalQuestions) * 100);
    const passed = score >= 70;
    const isPerfect = correctCount === totalQuestions;

    return (
      <View style={styles.resultContainer}>
        <MaterialCommunityIcons
          name={passed ? 'trophy' : 'emoticon-sad'}
          size={80}
          color={passed ? colors.gold : colors.red}
        />
        <Text style={styles.resultTitle}>
          {passed ? (isPerfect ? 'Perfect!' : 'Great Job!') : 'Try Again'}
        </Text>
        <Text style={styles.resultScore}>Score: {score}%</Text>
        <Text style={styles.resultDetail}>
          {correctCount}/{totalQuestions} correct
        </Text>
        {passed && (
          <View style={styles.xpEarned}>
            <MaterialCommunityIcons name="star-four-points" size={24} color={colors.xp} />
            <Text style={styles.xpEarnedText}>
              +{correctCount * 10 + (isPerfect ? 50 : 0)} XP
            </Text>
          </View>
        )}
        <TouchableOpacity
          style={[styles.resultBtn, { backgroundColor: passed ? colors.primary : colors.accent }]}
          onPress={() => {
            finishQuiz();
          }}
          activeOpacity={0.8}
        >
          <Text style={styles.resultBtnText}>
            {passed ? 'Continue' : 'See Results'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (quizDone) {
    return (
      <View style={styles.resultContainer}>
        <MaterialCommunityIcons name="check-circle" size={80} color={colors.success} />
        <Text style={styles.resultTitle}>Quiz Complete!</Text>
        <TouchableOpacity
          style={[styles.resultBtn, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate('LessonsList')}
          activeOpacity={0.8}
        >
          <Text style={styles.resultBtnText}>Back to Lessons</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
          <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <ProgressBar progress={progress} height={8} />
        </View>
        <View style={styles.hearts}>
          {[...Array(3)].map((_, i) => (
            <MaterialCommunityIcons
              key={i}
              name={i < hearts ? 'heart' : 'heart-outline'}
              size={22}
              color={i < hearts ? colors.heart : colors.disabled}
            />
          ))}
        </View>
      </View>

      {/* Question type label */}
      <View style={styles.typeLabel}>
        <Text style={styles.typeLabelText}>
          {q.type === 'multiple_choice' ? 'What does this mean?' :
           q.type === 'translation' ? 'Translate to Shona' : 'Fill in the blank'}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <QuizCard
          question={q.question}
          options={q.options}
          selectedIndex={selectedIndex}
          correctIndex={q.correctIndex}
          onSelect={handleSelect}
          disabled={selectedIndex !== null}
        />
        {q.hint && (
          <Text style={styles.hint}>{q.hint}</Text>
        )}
      </ScrollView>

      <Text style={styles.questionCounter}>
        Question {currentQ + 1} of {totalQuestions}
      </Text>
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
  closeBtn: {
    padding: 4,
  },
  progressBar: {
    flex: 1,
  },
  hearts: {
    flexDirection: 'row',
    gap: 2,
  },
  typeLabel: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  typeLabelText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scrollContent: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 16,
  },
  hint: {
    textAlign: 'center',
    fontSize: 16,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 8,
  },
  questionCounter: {
    textAlign: 'center',
    fontSize: 13,
    color: colors.textSecondary,
    paddingBottom: 24,
  },
  resultContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginTop: 16,
  },
  resultScore: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.textSecondary,
    marginTop: 8,
  },
  resultDetail: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 4,
  },
  xpEarned: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  xpEarnedText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.xp,
  },
  resultBtn: {
    marginTop: 32,
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 14,
  },
  resultBtnText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textLight,
  },
});
