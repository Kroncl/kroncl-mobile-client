import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import * as Font from 'expo-font';
import { View, Text } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from '@expo-google-fonts/jetbrains-mono';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  let [fontsLoaded] = useFonts({
    'Google-Sans': require('../assets/fonts/Google-Sans/GoogleSans-Medium.ttf'),
  });

  if (!fontsLoaded) return null;

  return (
    <Stack>
      <Stack.Screen name="(overview)/index" options={{ headerShown: false }} />
    </Stack>
  );
}