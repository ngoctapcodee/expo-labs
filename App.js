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
import { useAudioPlayer } from 'expo-audio';

// Data
const XYLOPHONE_KEYS = [
  { id: 1, note: 'C', label: 'Do', color: '#E53935', sound: require('./assets/sounds/note1.wav') },
  { id: 2, note: 'D', label: 'Re', color: '#FB8C00', sound: require('./assets/sounds/note2.wav') },
  { id: 3, note: 'E', label: 'Mi', color: '#FDD835', sound: require('./assets/sounds/note3.wav') },
  { id: 4, note: 'F', label: 'Fa', color: '#43A047', sound: require('./assets/sounds/note4.wav') },
  { id: 5, note: 'G', label: 'Sol', color: '#00897B', sound: require('./assets/sounds/note5.wav') },
  { id: 6, note: 'A', label: 'La', color: '#1E88E5', sound: require('./assets/sounds/note6.wav') },
  { id: 7, note: 'B', label: 'Si', color: '#8E24AA', sound: require('./assets/sounds/note7.wav') },
];

// Key Component using expo-audio
function XylophoneKey({ item, isActive, onActivate }) {
  const player = useAudioPlayer(item.sound);

  const handlePress = () => {
    try {
      player.seekTo(0);
      player.play();
    } catch {
      // Ignore playback interruption
    }
    onActivate(item.id);
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityLabel={`Play note ${item.note} (${item.label})`}
      style={({ pressed }) => [
        styles.keyBar,
        { backgroundColor: item.color },
        (pressed || isActive) && styles.keyBarActive,
      ]}
    >
      <View style={styles.pin} />
      <View style={styles.keyInfo}>
        <Text style={styles.noteLetter}>{item.note}</Text>
        <Text style={styles.noteLabel}>{item.label}</Text>
      </View>
      <View style={styles.pin} />
    </Pressable>
  );
}

// Root App
export default function App() {
  const [activeKeyId, setActiveKeyId] = useState(null);

  const handleActivate = (id) => {
    setActiveKeyId(id);
    setTimeout(() => {
      setActiveKeyId((current) => (current === id ? null : current));
    }, 160);
  };

  return (
    <View style={styles.app}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Xylophone</Text>
        <Text style={styles.headerSubtitle}>Tap any bar to play a note</Text>
      </View>

      <View style={styles.board}>
        {XYLOPHONE_KEYS.map((item) => (
          <XylophoneKey
            key={item.id}
            item={item}
            isActive={activeKeyId === item.id}
            onActivate={handleActivate}
          />
        ))}
      </View>
    </View>
  );
}

const TOP_INSET = Platform.OS === 'android' ? RNStatusBar.currentHeight || 28 : 48;

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#111827',
  },
  header: {
    backgroundColor: '#0F172A',
    paddingTop: TOP_INSET + 10,
    paddingBottom: 14,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1,
  },
  headerSubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 2,
  },
  board: {
    flex: 1,
    padding: 12,
    gap: 10,
  },
  keyBar: {
    flex: 1,
    borderRadius: 12,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  keyBarActive: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
  pin: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E2E8F0',
  },
  keyInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
  },
  noteLetter: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  noteLabel: {
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: 16,
    fontWeight: '600',
  },
});
