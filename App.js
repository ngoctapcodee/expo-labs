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

// Data
const PIP_POSITIONS = {
  1: [[0.5, 0.5]],
  2: [
    [0.26, 0.26],
    [0.74, 0.74],
  ],
  3: [
    [0.26, 0.26],
    [0.5, 0.5],
    [0.74, 0.74],
  ],
  4: [
    [0.26, 0.26],
    [0.74, 0.26],
    [0.26, 0.74],
    [0.74, 0.74],
  ],
  5: [
    [0.26, 0.26],
    [0.74, 0.26],
    [0.5, 0.5],
    [0.26, 0.74],
    [0.74, 0.74],
  ],
  6: [
    [0.26, 0.24],
    [0.74, 0.24],
    [0.26, 0.5],
    [0.74, 0.5],
    [0.26, 0.76],
    [0.74, 0.76],
  ],
};

// Logic
function randomDie() {
  return Math.floor(Math.random() * 6) + 1;
}

// Die Face Component
function DieFace({ value, size = 136 }) {
  const pipSize = size * 0.17;
  const pips = PIP_POSITIONS[value] || PIP_POSITIONS[1];

  return (
    <View style={[styles.dieBox, { width: size, height: size }]}>
      {pips.map(([x, y], index) => (
        <View
          key={index}
          style={[
            styles.pip,
            {
              width: pipSize,
              height: pipSize,
              borderRadius: pipSize / 2,
              left: x * size - pipSize / 2 - 5,
              top: y * size - pipSize / 2 - 5,
            },
          ]}
        />
      ))}
    </View>
  );
}

// Root App
export default function App() {
  const [leftDice, setLeftDice] = useState(1);
  const [rightDice, setRightDice] = useState(4);
  const [rollCount, setRollCount] = useState(0);
  const wobbleAnim = useRef(new Animated.Value(0)).current;

  const rollDice = () => {
    setLeftDice(randomDie());
    setRightDice(randomDie());
    setRollCount((prev) => prev + 1);

    wobbleAnim.setValue(0);
    Animated.sequence([
      Animated.timing(wobbleAnim, { toValue: -1, duration: 70, useNativeDriver: true }),
      Animated.timing(wobbleAnim, { toValue: 1, duration: 90, useNativeDriver: true }),
      Animated.timing(wobbleAnim, { toValue: 0, duration: 70, useNativeDriver: true }),
    ]).start();
  };

  const rotate = wobbleAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-8deg', '8deg'],
  });

  return (
    <View style={styles.app}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dicee</Text>
      </View>

      <View style={styles.stage}>
        <Text style={styles.hint}>Tap either die or press Roll Dice</Text>

        <View style={styles.diceRow}>
          <Pressable onPress={rollDice} accessibilityLabel={`Left die showing ${leftDice}`}>
            <Animated.View style={{ transform: [{ rotate }] }}>
              <DieFace value={leftDice} />
            </Animated.View>
          </Pressable>

          <Pressable onPress={rollDice} accessibilityLabel={`Right die showing ${rightDice}`}>
            <Animated.View style={{ transform: [{ rotate }] }}>
              <DieFace value={rightDice} />
            </Animated.View>
          </Pressable>
        </View>

        <View style={styles.statsPill}>
          <Text style={styles.statsText}>
            Total: <Text style={styles.statsBold}>{leftDice + rightDice}</Text>  •  Rolls:{' '}
            <Text style={styles.statsBold}>{rollCount}</Text>
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.rollBtn, pressed && styles.rollBtnPressed]}
          onPress={rollDice}
        >
          <Text style={styles.rollBtnText}>Roll Dice</Text>
        </Pressable>
      </View>
    </View>
  );
}

const TOP_INSET = Platform.OS === 'android' ? RNStatusBar.currentHeight || 28 : 48;

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#C62828',
  },
  header: {
    backgroundColor: '#8E0000',
    paddingTop: TOP_INSET + 12,
    paddingBottom: 16,
    alignItems: 'center',
    elevation: 6,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 28,
  },
  hint: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
  },
  diceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 22,
  },
  dieBox: {
    borderRadius: 22,
    borderWidth: 5,
    borderColor: '#FFFFFF',
    position: 'relative',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  pip: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
  },
  statsPill: {
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 999,
  },
  statsText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  statsBold: {
    fontWeight: '700',
  },
  rollBtn: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 999,
    elevation: 5,
  },
  rollBtnPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.97 }],
  },
  rollBtnText: {
    color: '#B71C1C',
    fontSize: 17,
    fontWeight: '700',
  },
});
