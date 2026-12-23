import { useEffect, useRef } from 'react';
import {
  Animated,
  Platform,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Svg, { Defs, Ellipse, LinearGradient, Path, Polygon, Stop } from 'react-native-svg';

// Diamond Artwork Component
function DiamondArt({ size = 260 }) {
  return (
    <Svg width={size} height={size * 0.88} viewBox="0 0 320 280">
      <Defs>
        <LinearGradient id="crownCenter" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#F0FDFF" />
          <Stop offset="50%" stopColor="#A5F3FC" />
          <Stop offset="100%" stopColor="#38BDF8" />
        </LinearGradient>
        <LinearGradient id="crownLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#E0F2FE" />
          <Stop offset="100%" stopColor="#7DD3FC" />
        </LinearGradient>
        <LinearGradient id="crownRight" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#BAE6FD" />
          <Stop offset="100%" stopColor="#0EA5E9" />
        </LinearGradient>
        <LinearGradient id="pavilionLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#0284C7" />
          <Stop offset="100%" stopColor="#0C4A6E" />
        </LinearGradient>
        <LinearGradient id="pavilionCenter" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#38BDF8" />
          <Stop offset="60%" stopColor="#0284C7" />
          <Stop offset="100%" stopColor="#0369A1" />
        </LinearGradient>
        <LinearGradient id="pavilionRight" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#7DD3FC" />
          <Stop offset="100%" stopColor="#075985" />
        </LinearGradient>
      </Defs>

      <Ellipse cx="160" cy="258" rx="74" ry="10" fill="#000000" opacity="0.25" />

      <Polygon
        points="82,42 238,42 212,102 108,102"
        fill="url(#crownCenter)"
        stroke="#E0F2FE"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <Polygon
        points="82,42 108,102 28,102"
        fill="url(#crownLeft)"
        stroke="#E0F2FE"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <Polygon
        points="238,42 292,102 212,102"
        fill="url(#crownRight)"
        stroke="#E0F2FE"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <Polygon points="82,42 160,42 108,102" fill="#FFFFFF" opacity="0.35" />
      <Polygon points="160,42 238,42 212,102" fill="#BAE6FD" opacity="0.3" />

      <Polygon
        points="28,102 108,102 160,242"
        fill="url(#pavilionLeft)"
        stroke="#E0F2FE"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <Polygon
        points="108,102 212,102 160,242"
        fill="url(#pavilionCenter)"
        stroke="#E0F2FE"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <Polygon
        points="212,102 292,102 160,242"
        fill="url(#pavilionRight)"
        stroke="#E0F2FE"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <Polygon points="108,102 160,102 160,242" fill="#FFFFFF" opacity="0.16" />

      <Path d="M52 28 L55 38 L65 41 L55 44 L52 54 L49 44 L39 41 L49 38 Z" fill="#FFFFFF" />
      <Path
        d="M270 50 L272 57 L279 59 L272 61 L270 68 L268 61 L261 59 L268 57 Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
      <Path
        d="M160 12 L162 20 L170 22 L162 24 L160 32 L158 24 L150 22 L158 20 Z"
        fill="#FFFFFF"
        opacity="0.85"
      />
    </Svg>
  );
}

// Root App
export default function App() {
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [floatAnim]);

  return (
    <View style={styles.shell}>
      <StatusBar style="light" />
      <View style={styles.titleBar}>
        <Text style={styles.titleText}>I Am Rich</Text>
      </View>

      <View style={styles.stage}>
        <View style={styles.halo}>
          <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
            <DiamondArt size={270} />
          </Animated.View>
        </View>
      </View>
    </View>
  );
}

const TOP_INSET = Platform.OS === 'android' ? RNStatusBar.currentHeight || 28 : 48;

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: '#546E7A',
  },
  titleBar: {
    backgroundColor: '#263238',
    paddingTop: TOP_INSET + 12,
    paddingBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  halo: {
    width: 310,
    height: 310,
    borderRadius: 155,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
