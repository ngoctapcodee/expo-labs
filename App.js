import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// BMI Calculation Logic
function calculateBmi(heightCm, weightKg) {
  const heightM = heightCm / 100;
  const raw = weightKg / (heightM * heightM);
  const bmi = Number(raw.toFixed(1));

  if (bmi < 18.5) {
    return {
      bmi: bmi.toFixed(1),
      category: 'UNDERWEIGHT',
      accent: '#38BDF8',
      interpretation:
        'Your body weight is lower than the normal range. Consider a balanced, nutrient-rich diet.',
    };
  }
  if (bmi < 25) {
    return {
      bmi: bmi.toFixed(1),
      category: 'NORMAL',
      accent: '#24D876',
      interpretation:
        'You have a normal body weight. Keep up your healthy lifestyle!',
    };
  }
  if (bmi < 30) {
    return {
      bmi: bmi.toFixed(1),
      category: 'OVERWEIGHT',
      accent: '#FBBF24',
      interpretation:
        'Your body weight is slightly above the normal range. Regular exercise can help.',
    };
  }
  return {
    bmi: bmi.toFixed(1),
    category: 'OBESE',
    accent: '#F87171',
    interpretation:
      'Your BMI is in the obese range. Consider consulting a healthcare professional for personalized guidance.',
  };
}

// Reusable Components
function ReusableCard({ children, active = false, style, onPress }) {
  const cardStyle = [styles.card, active && styles.cardActive, style];
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [...cardStyle, pressed && styles.pressed]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={cardStyle}>{children}</View>;
}

function GenderButton({ label, iconName, selected, onSelect }) {
  return (
    <ReusableCard active={selected} onPress={onSelect} style={styles.genderCard}>
      <Ionicons name={iconName} size={52} color={selected ? '#FFFFFF' : '#CBD5E1'} />
      <Text style={[styles.cardLabel, selected && styles.cardLabelActive]}>{label}</Text>
    </ReusableCard>
  );
}

function CounterCard({ label, value, unit = '', onDecrement, onIncrement, min, max }) {
  return (
    <ReusableCard style={styles.counterCard}>
      <Text style={styles.cardLabel}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={styles.metricValue}>{value}</Text>
        {unit ? <Text style={styles.metricUnit}>{unit}</Text> : null}
      </View>
      <View style={styles.counterRow}>
        <Pressable
          style={[styles.roundBtn, value <= min && styles.roundBtnDisabled]}
          onPress={onDecrement}
          disabled={value <= min}
          accessibilityLabel={`Decrease ${label.toLowerCase()}`}
        >
          <Text style={styles.roundBtnText}>−</Text>
        </Pressable>
        <Pressable
          style={[styles.roundBtn, value >= max && styles.roundBtnDisabled]}
          onPress={onIncrement}
          disabled={value >= max}
          accessibilityLabel={`Increase ${label.toLowerCase()}`}
        >
          <Text style={styles.roundBtnText}>+</Text>
        </Pressable>
      </View>
    </ReusableCard>
  );
}

function BottomActionButton({ label, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.bottomBtn, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Text style={styles.bottomBtnText}>{label}</Text>
    </Pressable>
  );
}

// Screens
function InputScreen({ navigation }) {
  const [gender, setGender] = useState('male');
  const [height, setHeight] = useState(172);
  const [weight, setWeight] = useState(65);
  const [age, setAge] = useState(24);

  const handleCalculate = () => {
    const result = calculateBmi(height, weight);
    navigation.navigate('Result', {
      ...result,
      gender,
      height,
      weight,
      age,
    });
  };

  return (
    <SafeAreaView style={styles.page} edges={['bottom']}>
      <View style={styles.grid}>
        <View style={styles.twoCol}>
          <GenderButton
            label="MALE"
            iconName="male"
            selected={gender === 'male'}
            onSelect={() => setGender('male')}
          />
          <GenderButton
            label="FEMALE"
            iconName="female"
            selected={gender === 'female'}
            onSelect={() => setGender('female')}
          />
        </View>

        <ReusableCard style={styles.heightCard}>
          <Text style={styles.cardLabel}>HEIGHT</Text>
          <View style={styles.valueRow}>
            <Text style={styles.metricValue}>{height}</Text>
            <Text style={styles.metricUnit}>cm</Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={120}
            maximumValue={220}
            step={1}
            value={height}
            onValueChange={(val) => setHeight(Math.round(val))}
            minimumTrackTintColor="#EB1555"
            maximumTrackTintColor="#8D8E98"
            thumbTintColor="#EB1555"
          />
          <View style={styles.sliderTicks}>
            <Text style={styles.tickText}>120 cm</Text>
            <Text style={styles.tickText}>220 cm</Text>
          </View>
        </ReusableCard>

        <View style={styles.twoCol}>
          <CounterCard
            label="WEIGHT"
            value={weight}
            unit="kg"
            min={25}
            max={250}
            onDecrement={() => setWeight((w) => Math.max(25, w - 1))}
            onIncrement={() => setWeight((w) => Math.min(250, w + 1))}
          />
          <CounterCard
            label="AGE"
            value={age}
            min={5}
            max={120}
            onDecrement={() => setAge((a) => Math.max(5, a - 1))}
            onIncrement={() => setAge((a) => Math.min(120, a + 1))}
          />
        </View>
      </View>

      <BottomActionButton label="CALCULATE" onPress={handleCalculate} />
    </SafeAreaView>
  );
}

function ResultScreen({ route, navigation }) {
  const data = route.params || {
    ...calculateBmi(172, 65),
    gender: 'male',
    height: 172,
    weight: 65,
    age: 24,
  };

  return (
    <SafeAreaView style={styles.page} edges={['bottom']}>
      <View style={styles.resultMain}>
        <Text style={styles.resultHeading}>Your Result</Text>

        <ReusableCard style={styles.resultCard}>
          <Text style={[styles.resultCategory, { color: data.accent }]}>
            {data.category}
          </Text>
          <Text style={styles.resultNumber}>{data.bmi}</Text>

          <View style={styles.resultMeta}>
            <Text style={styles.metaText}>Normal BMI range: 18.5 – 24.9 kg/m²</Text>
            <Text style={styles.metaText}>
              {data.gender.toUpperCase()} • {data.height} cm • {data.weight} kg • Age{' '}
              {data.age}
            </Text>
          </View>

          <Text style={styles.interpretation}>{data.interpretation}</Text>
        </ReusableCard>
      </View>

      <BottomActionButton label="RE-CALCULATE" onPress={() => navigation.goBack()} />
    </SafeAreaView>
  );
}

// Root App with Stack Navigation
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#0A0E21' },
            headerTintColor: '#FFFFFF',
            headerTitleAlign: 'center',
            headerTitleStyle: { fontWeight: '700', letterSpacing: 1.5 },
            contentStyle: { backgroundColor: '#0A0E21' },
          }}
        >
          <Stack.Screen
            name="Input"
            component={InputScreen}
            options={{ title: 'BMI CALCULATOR' }}
          />
          <Stack.Screen
            name="Result"
            component={ResultScreen}
            options={{ title: 'BMI RESULT' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#0A0E21',
  },
  grid: {
    flex: 1,
    padding: 16,
    gap: 14,
  },
  twoCol: {
    flex: 1,
    flexDirection: 'row',
    gap: 14,
  },
  card: {
    flex: 1,
    backgroundColor: '#1D1E33',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardActive: {
    backgroundColor: '#252742',
    borderColor: '#EB1555',
  },
  pressed: {
    opacity: 0.88,
  },
  genderCard: {
    gap: 8,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#8D8E98',
  },
  cardLabelActive: {
    color: '#FFFFFF',
  },
  heightCard: {
    flex: 1.05,
    paddingHorizontal: 20,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginVertical: 4,
  },
  metricValue: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '800',
  },
  metricUnit: {
    color: '#8D8E98',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 4,
  },
  slider: {
    width: '100%',
    height: 36,
  },
  sliderTicks: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tickText: {
    color: '#8D8E98',
    fontSize: 12,
  },
  counterCard: {
    gap: 6,
  },
  counterRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 6,
  },
  roundBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#4C4F5E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundBtnDisabled: {
    opacity: 0.4,
  },
  roundBtnText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 26,
  },
  resultMain: {
    flex: 1,
    padding: 18,
    gap: 16,
  },
  resultHeading: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
  },
  resultCard: {
    flex: 1,
    padding: 24,
    gap: 16,
  },
  resultCategory: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
  },
  resultNumber: {
    color: '#FFFFFF',
    fontSize: 74,
    fontWeight: '800',
  },
  resultMeta: {
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
  },
  interpretation: {
    color: '#E2E8F0',
    fontSize: 17,
    lineHeight: 26,
    textAlign: 'center',
  },
  bottomBtn: {
    backgroundColor: '#EB1555',
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
  },
});
