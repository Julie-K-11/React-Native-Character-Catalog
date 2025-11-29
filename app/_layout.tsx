import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="catalog" 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="character/[id]" 
        options={{ headerShown: false }} 
      />
    </Stack>
  );
}