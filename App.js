import { useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
} from 'react-native-svg';

// Data
const PROFILE = {
  name: 'Ngoc Tap Code',
  title: 'REACT NATIVE DEVELOPER',
  phone: '+84 912 345 678',
  email: 'ngoctapcodee@example.com',
};

// Avatar Component
function AvatarArt({ size = 124 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Defs>
        <LinearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#80CBC4" />
          <Stop offset="100%" stopColor="#004D40" />
        </LinearGradient>
        <LinearGradient id="shirt" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#263238" />
          <Stop offset="100%" stopColor="#102027" />
        </LinearGradient>
      </Defs>
      <Circle cx="100" cy="100" r="100" fill="url(#bg)" />
      <Path
        d="M36 196 C40 152, 68 136, 100 136 C132 136, 160 152, 164 196 Z"
        fill="url(#shirt)"
      />
      <Polygon points="84,138 100,158 116,138" fill="#4DB6AC" />
      <Rect x="87" y="114" width="26" height="28" rx="10" fill="#F1C27D" />
      <Ellipse cx="100" cy="76" rx="46" ry="44" fill="#1E293B" />
      <Ellipse cx="100" cy="84" rx="37" ry="42" fill="#F5CBA7" />
      <Circle cx="62" cy="86" r="7" fill="#F1C27D" />
      <Circle cx="138" cy="86" r="7" fill="#F1C27D" />
      <Path
        d="M62 76 C62 44, 138 40, 138 76 C130 60, 114 55, 96 58 C80 61, 70 66, 62 76 Z"
        fill="#1E293B"
      />
      <Rect
        x="70"
        y="75"
        width="24"
        height="16"
        rx="5"
        stroke="#0F172A"
        strokeWidth="3"
        fill="rgba(255,255,255,0.2)"
      />
      <Rect
        x="106"
        y="75"
        width="24"
        height="16"
        rx="5"
        stroke="#0F172A"
        strokeWidth="3"
        fill="rgba(255,255,255,0.2)"
      />
      <Line x1="94" y1="83" x2="106" y2="83" stroke="#0F172A" strokeWidth="3" />
      <Circle cx="82" cy="83" r="3.2" fill="#0F172A" />
      <Circle cx="118" cy="83" r="3.2" fill="#0F172A" />
      <Path
        d="M87 103 Q100 113 113 103"
        fill="none"
        stroke="#8D5524"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

// Root App
export default function App() {
  const [fontsLoaded] = useFonts({
    Pacifico: require('./assets/fonts/Pacifico-Regular.ttf'),
    OpenSans: require('./assets/fonts/OpenSans-Regular.ttf'),
    OpenSansBold: require('./assets/fonts/OpenSans-Bold.ttf'),
  });
  const [statusMessage, setStatusMessage] = useState('');

  const handleOpenLink = async (url, label) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        setStatusMessage(`Contact ${label}: ${url.replace(/^(tel:|mailto:)/, '')}`);
      }
    } catch {
      setStatusMessage(`Unable to open ${label}`);
    }
  };

  const nameFont = fontsLoaded ? { fontFamily: 'Pacifico' } : {};
  const boldFont = fontsLoaded ? { fontFamily: 'OpenSansBold' } : { fontWeight: '700' };

  return (
    <View style={styles.page}>
      <StatusBar style="light" />
      <View style={styles.card}>
        <View style={styles.avatarRing}>
          <View style={styles.avatarClip}>
            <AvatarArt size={124} />
          </View>
        </View>

        <Text style={[styles.name, nameFont]}>{PROFILE.name}</Text>
        <Text style={[styles.title, boldFont]}>{PROFILE.title}</Text>

        <View style={styles.divider} />

        <View style={styles.contactList}>
          <Pressable
            style={({ pressed }) => [styles.contactCard, pressed && styles.cardPressed]}
            onPress={() =>
              handleOpenLink(`tel:${PROFILE.phone.replace(/\s+/g, '')}`, 'Phone')
            }
          >
            <Ionicons name="call" size={22} color="#00796B" />
            <Text style={[styles.contactText, boldFont]}>{PROFILE.phone}</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.contactCard, pressed && styles.cardPressed]}
            onPress={() => handleOpenLink(`mailto:${PROFILE.email}`, 'Email')}
          >
            <Ionicons name="mail" size={22} color="#00796B" />
            <Text style={[styles.contactText, boldFont]}>{PROFILE.email}</Text>
          </Pressable>
        </View>

        {statusMessage ? <Text style={styles.statusText}>{statusMessage}</Text> : null}
      </View>
    </View>
  );
}

const TOP_INSET = Platform.OS === 'android' ? RNStatusBar.currentHeight || 24 : 44;

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#00695C',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: TOP_INSET,
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
  },
  avatarRing: {
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  avatarClip: {
    width: 124,
    height: 124,
    borderRadius: 62,
    overflow: 'hidden',
  },
  name: {
    fontSize: 36,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  title: {
    marginTop: 6,
    fontSize: 14,
    letterSpacing: 3,
    color: '#B2DFDB',
    textAlign: 'center',
  },
  divider: {
    width: 160,
    height: 1,
    backgroundColor: 'rgba(178, 223, 219, 0.55)',
    marginVertical: 22,
  },
  contactList: {
    width: '100%',
    gap: 14,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  contactText: {
    fontSize: 16,
    color: '#004D40',
  },
  statusText: {
    marginTop: 14,
    color: '#E0F2F1',
    fontSize: 13,
  },
});
