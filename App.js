import { useRef, useState } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Svg, { Polygon } from 'react-native-svg';

// Data
const MAGIC_ANSWERS = [
  'YES',
  'NO',
  'ASK AGAIN\nLATER',
  'THE ANSWER\nIS YES',
  'I HAVE\nNO IDEA',
  'DEFINITELY\nYES',
  'OUTLOOK\nGOOD',
  'DOUBTFUL',
];

// Root App
export default function App() {
  const [answerIndex, setAnswerIndex] = useState(null);
  const [isShaking, setIsShaking] = useState(false);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const askBall = () => {
    if (isShaking) return;
    setIsShaking(true);

    shakeAnim.setValue(0);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: -12, duration: 75, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 12, duration: 75, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 75, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 75, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 75, useNativeDriver: true }),
    ]).start(() => {
      let next = Math.floor(Math.random() * MAGIC_ANSWERS.length);
      if (MAGIC_ANSWERS.length > 1 && next === answerIndex) {
        next = (next + 1) % MAGIC_ANSWERS.length;
      }
      setAnswerIndex(next);
      setIsShaking(false);
    });
  };

  const currentAnswer = answerIndex === null ? null : MAGIC_ANSWERS[answerIndex];

  return (
    <View style={styles.app}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ask Me Anything</Text>
      </View>

      <View style={styles.stage}>
        <Text style={styles.subtitle}>
          Think of a yes-or-no question, then tap the Magic 8 Ball.
        </Text>

        <Pressable
          onPress={askBall}
          accessibilityLabel="Tap the Magic 8 Ball for a random answer"
        >
          <Animated.View
            style={[styles.eightBall, { transform: [{ translateX: shakeAnim }] }]}
          >
            <View style={styles.gloss} />
            <View style={styles.window}>
              {currentAnswer ? (
                <View style={styles.triangleContainer}>
                  <Svg width={132} height={120} viewBox="0 0 132 120">
                    <Polygon points="66,6 126,112 6,112" fill="#1D4ED8" />
                  </Svg>
                  <Text style={styles.answerText}>{currentAnswer}</Text>
                </View>
              ) : (
                <View style={styles.eightBadge}>
                  <Text style={styles.eightNumber}>8</Text>
                </View>
              )}
            </View>
          </Animated.View>
        </Pressable>

        <View style={styles.captionPill}>
          <Text style={styles.captionText}>
            {isShaking
              ? 'Consulting the oracle...'
              : currentAnswer
                ? `Answer: ${currentAnswer.replace('\n', ' ')}`
                : 'Tap the ball to reveal your answer'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const TOP_INSET = Platform.OS === 'android' ? RNStatusBar.currentHeight || 28 : 48;

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#1976D2',
  },
  header: {
    backgroundColor: '#0D47A1',
    paddingTop: TOP_INSET + 12,
    paddingBottom: 16,
    alignItems: 'center',
    elevation: 6,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 28,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: 16,
    textAlign: 'center',
    maxWidth: 320,
  },
  eightBall: {
    width: 286,
    height: 286,
    borderRadius: 143,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
  },
  gloss: {
    position: 'absolute',
    top: 26,
    left: 44,
    width: 84,
    height: 44,
    borderRadius: 42,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    transform: [{ rotate: '-28deg' }],
  },
  window: {
    width: 152,
    height: 152,
    borderRadius: 76,
    backgroundColor: '#0F172A',
    borderWidth: 6,
    borderColor: '#1F2937',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  eightBadge: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eightNumber: {
    fontSize: 72,
    fontWeight: '800',
    color: '#0F172A',
  },
  triangleContainer: {
    width: 132,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  answerText: {
    position: 'absolute',
    top: 48,
    color: '#E0F2FE',
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 16,
  },
  captionPill: {
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 999,
  },
  captionText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
