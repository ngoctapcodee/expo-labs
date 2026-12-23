import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';

// Weather API Logic
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function getApiKey() {
  const key = process.env.EXPO_PUBLIC_OWM_API_KEY?.trim();
  if (!key || key === 'your_openweathermap_api_key_here') {
    throw new Error(
      'Missing OpenWeatherMap API key. Copy .env.example to .env and set EXPO_PUBLIC_OWM_API_KEY.'
    );
  }
  return key;
}

async function requestWeather(params) {
  const apiKey = getApiKey();
  const query = new URLSearchParams({
    ...params,
    appid: apiKey,
    units: 'metric',
  });

  const response = await fetch(`${BASE_URL}?${query.toString()}`);

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid OpenWeatherMap API key. Check EXPO_PUBLIC_OWM_API_KEY in .env.');
    }
    if (response.status === 404) {
      throw new Error('City not found. Please check the spelling and try again.');
    }
    throw new Error(`Weather request failed (${response.status}). Please try again.`);
  }

  return response.json();
}

function fetchWeatherByCity(city) {
  const trimmed = city.trim();
  if (!trimmed) {
    return Promise.reject(new Error('Please enter a city name.'));
  }
  return requestWeather({ q: trimmed });
}

function fetchWeatherByCoords(lat, lon) {
  return requestWeather({ lat: String(lat), lon: String(lon) });
}

// Display Helpers
function getWeatherIcon(conditionId) {
  if (conditionId < 300) return '⛈️';
  if (conditionId < 400) return '🌦️';
  if (conditionId < 600) return '🌧️';
  if (conditionId < 700) return '❄️';
  if (conditionId < 800) return '🌫️';
  if (conditionId === 800) return '☀️';
  if (conditionId <= 804) return '☁️';
  return '🌤️';
}

function getWeatherAdvice(tempCelsius) {
  if (tempCelsius >= 28) return 'Stay hydrated and wear light, breathable clothes.';
  if (tempCelsius >= 20) return 'Pleasant weather — great time for a walk outside.';
  if (tempCelsius >= 12) return 'A light jacket or sweater will keep you comfortable.';
  return 'Bundle up warm with a coat, scarf, and gloves.';
}

// Root App
export default function App() {
  const [cityInput, setCityInput] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUseLocation = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        throw new Error(
          'Location permission denied. You can still search by city name.'
        );
      }
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const data = await fetchWeatherByCoords(
        position.coords.latitude,
        position.coords.longitude
      );
      setWeather(data);
    } catch (err) {
      setError(err.message || 'Unable to fetch weather for your location.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (process.env.EXPO_PUBLIC_OWM_API_KEY) {
      handleUseLocation();
    }
  }, [handleUseLocation]);

  const handleCitySearch = async () => {
    if (!cityInput.trim()) {
      setError('Please enter a city name.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const data = await fetchWeatherByCity(cityInput);
      setWeather(data);
    } catch (err) {
      setError(err.message || 'Could not load weather data.');
    } finally {
      setLoading(false);
    }
  };

  const condition = weather?.weather?.[0];
  const temp = weather ? Math.round(weather.main.temp) : null;

  return (
    <KeyboardAvoidingView
      style={styles.app}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Clima</Text>
        <Pressable
          style={({ pressed }) => [
            styles.locationBtn,
            pressed && styles.pressed,
            loading && styles.disabled,
          ]}
          onPress={handleUseLocation}
          disabled={loading}
        >
          <Text style={styles.locationBtnText}>📍 My Location</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search city (e.g., Hanoi, Tokyo)..."
            placeholderTextColor="#94A3B8"
            value={cityInput}
            onChangeText={setCityInput}
            onSubmitEditing={handleCitySearch}
            returnKeyType="search"
          />
          <Pressable
            style={({ pressed }) => [
              styles.searchBtn,
              pressed && styles.pressed,
              loading && styles.disabled,
            ]}
            onPress={handleCitySearch}
            disabled={loading}
          >
            <Text style={styles.searchBtnText}>Search</Text>
          </Pressable>
        </View>

        {loading && (
          <View style={styles.statusCard}>
            <ActivityIndicator size="large" color="#38BDF8" />
            <Text style={styles.statusText}>Fetching live weather...</Text>
          </View>
        )}

        {!loading && error ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorTitle}>Unable to load weather</Text>
            <Text style={styles.errorMessage}>{error}</Text>
          </View>
        ) : null}

        {!loading && weather ? (
          <View style={styles.weatherCard}>
            <Text style={styles.cityName}>
              {weather.name}
              {weather.sys?.country ? `, ${weather.sys.country}` : ''}
            </Text>
            <Text style={styles.description}>{condition?.description}</Text>

            <View style={styles.heroRow}>
              <Text style={styles.emoji}>{getWeatherIcon(condition?.id ?? 800)}</Text>
              <Text style={styles.temp}>{temp}°C</Text>
            </View>

            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>FEELS LIKE</Text>
                <Text style={styles.metricValue}>
                  {Math.round(weather.main.feels_like)}°C
                </Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>HUMIDITY</Text>
                <Text style={styles.metricValue}>{weather.main.humidity}%</Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>WIND</Text>
                <Text style={styles.metricValue}>
                  {weather.wind?.speed ?? 0} m/s
                </Text>
              </View>
            </View>

            <Text style={styles.advice}>{getWeatherAdvice(temp)}</Text>
          </View>
        ) : null}

        {!loading && !weather && !error ? (
          <View style={styles.statusCard}>
            <Text style={styles.statusText}>
              Search for any city above or tap My Location to view live weather
              conditions.
            </Text>
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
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
    backgroundColor: '#1E293B',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerTitle: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1,
  },
  locationBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  locationBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  container: {
    padding: 20,
    gap: 16,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 15,
  },
  searchBtn: {
    backgroundColor: '#0284C7',
    borderRadius: 12,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  searchBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
  statusCard: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statusText: {
    color: '#CBD5E1',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  errorCard: {
    backgroundColor: 'rgba(127, 29, 29, 0.55)',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(248, 113, 113, 0.45)',
  },
  errorTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  errorMessage: {
    color: '#FECACA',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  weatherCard: {
    backgroundColor: '#1E3A5F',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
  },
  cityName: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  description: {
    color: '#CBD5E1',
    fontSize: 15,
    textTransform: 'capitalize',
    marginTop: 4,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginVertical: 20,
  },
  emoji: {
    fontSize: 64,
  },
  temp: {
    color: '#FFFFFF',
    fontSize: 64,
    fontWeight: '800',
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    marginBottom: 18,
  },
  metricBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 4,
  },
  metricLabel: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  metricValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  advice: {
    color: '#E0F2FE',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
});
