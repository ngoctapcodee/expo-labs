import { useState } from 'react';
import {
  Platform,
  Pressable,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

// Data
const QUESTIONS = [
  { id: 1, text: 'Some cats are actually allergic to humans.', answer: true },
  { id: 2, text: 'You can lead a cow down stairs but not up stairs.', answer: false },
  { id: 3, text: 'Approximately one quarter of human bones are in the feet.', answer: true },
  { id: 4, text: 'A slug’s blood is green.', answer: true },
  { id: 5, text: 'Buzz Aldrin’s mother’s maiden name was "Moon".', answer: true },
  { id: 6, text: 'It is illegal to pee in the Ocean in Portugal.', answer: true },
  {
    id: 7,
    text: 'No piece of square dry paper can be folded in half more than 7 times.',
    answer: false,
  },
  {
    id: 8,
    text: 'In London, UK, if you happen to die in the House of Parliament, you are technically entitled to a state funeral.',
    answer: true,
  },
  {
    id: 9,
    text: 'The loudest sound produced by any animal is 188 decibels. That animal is the African Elephant.',
    answer: false,
  },
  { id: 10, text: 'Google was originally called "Backrub".', answer: true },
];

// Quiz Logic Hook
function useQuiz(questions) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState([]);

  const totalQuestions = questions.length;
  const isFinished = currentIndex >= totalQuestions;
  const currentQuestion = isFinished ? null : questions[currentIndex];
  const score = results.filter(Boolean).length;

  const answerQuestion = (userChoice) => {
    if (isFinished) return;
    const isCorrect = userChoice === currentQuestion.answer;
    setResults((prev) => [...prev, isCorrect]);
    setCurrentIndex((prev) => prev + 1);
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setResults([]);
  };

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    results,
    score,
    isFinished,
    answerQuestion,
    restartQuiz,
  };
}

// Root App
export default function App() {
  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    results,
    score,
    isFinished,
    answerQuestion,
    restartQuiz,
  } = useQuiz(QUESTIONS);

  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <View style={styles.app}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Quizzler</Text>
        <Text style={styles.progressText}>
          {isFinished
            ? `Completed (${totalQuestions}/${totalQuestions})`
            : `Question ${currentIndex + 1} of ${totalQuestions}`}
        </Text>
      </View>

      <View style={styles.container}>
        {isFinished ? (
          <View style={styles.card}>
            <Text style={styles.eyebrow}>QUIZ COMPLETE!</Text>
            <Text style={styles.scoreHeading}>
              You scored {score} / {totalQuestions}
            </Text>
            <Text style={styles.summaryMessage}>
              {percentage >= 80
                ? 'Outstanding work! You really know your trivia.'
                : percentage >= 50
                  ? 'Nice job! Want to try for a perfect score?'
                  : 'Good effort! Give it another try to beat your score.'}
            </Text>
            <Pressable
              style={({ pressed }) => [styles.btn, styles.btnRestart, pressed && styles.pressed]}
              onPress={restartQuiz}
            >
              <Text style={styles.btnText}>Restart Quiz</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.questionText}>{currentQuestion.text}</Text>
            </View>

            <View style={styles.actions}>
              <Pressable
                style={({ pressed }) => [styles.btn, styles.btnTrue, pressed && styles.pressed]}
                onPress={() => answerQuestion(true)}
              >
                <Text style={styles.btnText}>True</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [styles.btn, styles.btnFalse, pressed && styles.pressed]}
                onPress={() => answerQuestion(false)}
              >
                <Text style={styles.btnText}>False</Text>
              </Pressable>
            </View>
          </>
        )}

        <View style={styles.scorekeeper}>
          {results.length === 0 ? (
            <Text style={styles.placeholder}>Your answer icons will appear here</Text>
          ) : (
            results.map((isCorrect, idx) => (
              <View
                key={idx}
                style={[styles.iconBadge, isCorrect ? styles.iconCorrect : styles.iconWrong]}
              >
                <Ionicons
                  name={isCorrect ? 'checkmark' : 'close'}
                  size={18}
                  color={isCorrect ? '#4ADE80' : '#F87171'}
                />
              </View>
            ))
          )}
        </View>
      </View>
    </View>
  );
}

const TOP_INSET = Platform.OS === 'android' ? RNStatusBar.currentHeight || 28 : 48;

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: TOP_INSET + 10,
    paddingBottom: 14,
    paddingHorizontal: 20,
    backgroundColor: '#0B1120',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  headerTitle: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '700',
  },
  progressText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
    gap: 18,
  },
  card: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  questionText: {
    color: '#F8FAFC',
    fontSize: 22,
    lineHeight: 32,
    textAlign: 'center',
    fontWeight: '500',
  },
  eyebrow: {
    color: '#38BDF8',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
  },
  scoreHeading: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    marginVertical: 10,
  },
  summaryMessage: {
    color: '#CBD5E1',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  actions: {
    gap: 12,
  },
  btn: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  btnTrue: {
    backgroundColor: '#16A34A',
  },
  btnFalse: {
    backgroundColor: '#DC2626',
  },
  btnRestart: {
    backgroundColor: '#0284C7',
    minWidth: 190,
  },
  pressed: {
    opacity: 0.85,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  scorekeeper: {
    minHeight: 48,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#0B1120',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  placeholder: {
    color: '#64748B',
    fontSize: 13,
  },
  iconBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCorrect: {
    backgroundColor: 'rgba(22, 163, 74, 0.22)',
  },
  iconWrong: {
    backgroundColor: 'rgba(220, 38, 38, 0.22)',
  },
});
