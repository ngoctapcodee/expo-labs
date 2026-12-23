# Lab 09 — Clima (Expo)

A live weather app built with React Native + Expo using expo-location, fetch, and the OpenWeatherMap API with loading and error states.

## Environment Setup
1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Copy `.env.example` to `.env` and add your key:
   ```bash
   cp .env.example .env
   ```
   ```env
   EXPO_PUBLIC_OWM_API_KEY=your_actual_api_key
   ```
## How to Run (Expo Go)
```bash
npm install
npx expo start
```
Scan the QR code with the **Expo Go** app on Android or iOS.

## Verification
```bash
npx expo-doctor
npx expo export --platform android
```
