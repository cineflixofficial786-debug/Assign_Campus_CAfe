import { Stack } from 'expo-router';

// Root layout: one screen (the menu) inside a Stack navigator.
// The header says "Menu" because the cafe name, Final Bucks,
// is shown as the heading on the screen itself.
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Menu' }} />
    </Stack>
  );
}
