import { View, Text } from 'react-native';
import { Link, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Página no encontrada' }} />
      <View className="flex-1 items-center justify-center bg-white px-8">
        <Ionicons name="alert-circle-outline" size={64} color="#D4D4D4" />
        <Text className="text-xl font-bold text-neutral-900 mt-4">
          Página no encontrada
        </Text>
        <Text className="text-base text-neutral-500 text-center mt-2">
          La página que buscas no existe o fue movida.
        </Text>
        <Link href="/(tabs)" className="mt-6">
          <Text className="text-base font-semibold text-primary-600">
            Volver al inicio
          </Text>
        </Link>
      </View>
    </>
  );
}
