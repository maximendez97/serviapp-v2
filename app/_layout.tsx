import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '../global.css';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 2,
    },
  },
});

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="service/[id]"
          options={{
            headerShown: true,
            headerTitle: 'Detalle del Servicio',
            headerBackTitle: 'Atrás',
          }}
        />
        <Stack.Screen
          name="provider/[id]"
          options={{
            headerShown: true,
            headerTitle: 'Perfil del Proveedor',
            headerBackTitle: 'Atrás',
          }}
        />
        <Stack.Screen
          name="booking/[id]"
          options={{
            headerShown: true,
            headerTitle: 'Detalle de Contratación',
            headerBackTitle: 'Atrás',
          }}
        />
        <Stack.Screen
          name="chat/[id]"
          options={{
            headerShown: true,
            headerTitle: 'Chat',
            headerBackTitle: 'Atrás',
          }}
        />
        <Stack.Screen
          name="dispute/[id]"
          options={{
            headerShown: true,
            headerTitle: 'Disputa',
            headerBackTitle: 'Atrás',
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </QueryClientProvider>
  );
}
