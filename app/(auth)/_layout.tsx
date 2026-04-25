import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" /> 
      <Stack.Screen name="email-entry" /> 
      <Stack.Screen name="password-login" />
      <Stack.Screen name="home" /> 
    </Stack>
  );
}