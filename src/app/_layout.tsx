
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
    >
      <StatusBar style="auto" />

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="symptoms" />
        <Stack.Screen name="diagnosis" />
        <Stack.Screen name="reports" />
        <Stack.Screen name="doctors" />
        <Stack.Screen name="consultations" />
        <Stack.Screen name="prescriptions" />
        <Stack.Screen name="recovery" />
        <Stack.Screen name="family" />
        <Stack.Screen name="emergency" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="rewards" />
      </Stack>
    </ThemeProvider>
  );
}
