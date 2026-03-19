import { useState } from 'react';
import { View, Text, Pressable, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)');
    }, 1000);
  };

  const handleDemoLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)');
    }, 500);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View className="items-center mb-10">
            <View className="w-20 h-20 rounded-2xl bg-primary-600 items-center justify-center mb-4">
              <Ionicons name="construct" size={40} color="#fff" />
            </View>
            <Text className="text-3xl font-bold text-neutral-900">ServiAPP</Text>
            <Text className="text-base text-neutral-500 mt-1">
              Servicios de confianza, cerca de ti
            </Text>
          </View>

          {/* Form */}
          <View className="gap-4">
            <Input
              label="Correo electrónico"
              placeholder="tu@email.com"
              icon="mail"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Input
              label="Contraseña"
              placeholder="••••••••"
              icon="lock-closed"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <Pressable className="self-end">
              <Text className="text-sm text-primary-600 font-medium">
                ¿Olvidaste tu contraseña?
              </Text>
            </Pressable>

            <Button
              title="Iniciar Sesión"
              onPress={handleLogin}
              loading={loading}
            />

            {/* Divider */}
            <View className="flex-row items-center my-2">
              <View className="flex-1 h-px bg-neutral-200" />
              <Text className="text-sm text-neutral-400 mx-4">o</Text>
              <View className="flex-1 h-px bg-neutral-200" />
            </View>

            {/* Social Login */}
            <Button
              title="Continuar con Google"
              variant="outline"
              onPress={() => handleDemoLogin()}
              icon={<Ionicons name="logo-google" size={18} color="#2563EB" />}
            />

            {/* Demo Mode */}
            <Button
              title="Entrar como Demo"
              variant="ghost"
              onPress={handleDemoLogin}
              icon={<Ionicons name="flash" size={18} color="#2563EB" />}
            />
          </View>

          {/* Register Link */}
          <View className="flex-row items-center justify-center mt-8">
            <Text className="text-sm text-neutral-500">¿No tienes cuenta? </Text>
            <Pressable onPress={() => router.push('/(auth)/register')}>
              <Text className="text-sm font-semibold text-primary-600">
                Regístrate
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
