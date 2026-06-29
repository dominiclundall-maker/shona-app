import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useAppContext } from '../context/AppContext';
import LessonCard from '../components/LessonCard';
import lessons from '../data/lessons';
import colors from '../theme/colors';

export default function LessonsScreen({ navigation }) {
  const { state } = useAppContext();

  function getLessonProgress(lesson) {
    const wordCount = lesson.words.length;
    const learnedCount = lesson.words.filter(w => state.wordProgress[w.id]).length;
    const quizScore = state.quizScores[lesson.id] || 0;
    // Progress = 50% words seen + 50% quiz passed
    const wordRatio = learnedCount / wordCount;
    const quizRatio = quizScore >= 70 ? 1 : 0;
    return wordRatio * 0.5 + quizRatio * 0.5;
  }

  function isLessonUnlocked(index) {
    if (index === 0) return true;
    const prevLesson = lessons[index - 1];
    return state.completedLessons.includes(prevLesson.id);
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={lessons}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.heading}>Lesson Path</Text>
            <Text style={styles.subtitle}>
              {state.completedLessons.length}/{lessons.length} completed
            </Text>
          </View>
        }
        renderItem={({ item, index }) => {
          const unlocked = isLessonUnlocked(index);
          const completed = state.completedLessons.includes(item.id);
          const progress = getLessonProgress(item);

          return (
            <View>
              {index > 0 && (
                <View style={styles.connector}>
                  <View style={[styles.line, completed && styles.lineCompleted]} />
                </View>
              )}
              <LessonCard
                lesson={item}
                progress={progress}
                isLocked={!unlocked}
                isCompleted={completed}
                onPress={() => navigation.navigate('LessonDetail', { lessonId: item.id })}
              />
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    paddingBottom: 32,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  connector: {
    alignItems: 'center',
    height: 20,
  },
  line: {
    width: 3,
    flex: 1,
    backgroundColor: colors.border,
    borderRadius: 2,
  },
  lineCompleted: {
    backgroundColor: colors.primary,
  },
});
