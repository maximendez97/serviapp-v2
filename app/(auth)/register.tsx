import { useState } from 'react';
import { View, Text, Pressable, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

type UserType = 'client' | 'provider';

export default function RegisterScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<UserType>('client');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)');
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Back Button */}
        <View className="px-4 pt-2">
          <Pressable onPress={() => (step > 1 ? setStep(step - 1) : router.back())} className="flex-row items-center">
            <Ionicons name="arrow-back" size={24} color="#171717" />
            <Text className="text-base text-neutral-900 ml-1">Atrás</Text>
          </Pressable>
        </View>

        {/* Progress */}
        <View className="flex-row px-4 mt-4 gap-2">
          {[1, 2].map((s) => (
            <View
              key={s}
              className={`flex-1 h-1 rounded-full ${s <= step ? 'bg-primary-600' : 'bg-neutral-200'}`}
            />
          ))}
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ padding: 24, paddingTop: 32 }}
          keyboardShouldPersistTaps="handled"
        >
          {step === 1 && (
            <View>
              <Text className="text-2xl font-bold text-neutral-900">
                ¿Cómo quieres usar ServiAPP?
              </Text>
              <Text className="text-base text-neutral-500 mt-2 mb-8">
                Podrás cambiar esto después. Es solo para personalizar tu experiencia.
              </Text>

              <Pressable
                onPress={() => setUserType('client')}
                className={`p-5 rounded-2xl border-2 mb-4 ${
                  userType === 'client' ? 'border-primary-600 bg-primary-50' : 'border-neutral-200'
                }`}
              >
                <View className="flex-row items-center gap-3">
                  <View className="w-12 h-12 rounded-full bg-primary-100 items-center justify-center">
                    <Ionicons name="search" size={24} color="#2563EB" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-lg font-semibold text-neutral-900">
                      Busco servicios
                    </Text>
                    <Text className="text-sm text-neutral-500 mt-0.5">
                      Quiero contratar proveedores confiables
                    </Text>
                  </View>
                  {userType === 'client' && (
                    <Ionicons name="checkmark-circle" size={24} color="#2563EB" />
                  )}
                </View>
              </Pressable>

              <Pressable
                onPress={() => setUserType('provider')}
                className={`p-5 rounded-2xl border-2 ${
                  userType === 'provider' ? 'border-accent-600 bg-accent-50' : 'border-neutral-200'
                }`}
              >
                <View className="flex-row items-center gap-3">
                  <View className="w-12 h-12 rounded-full bg-accent-100 items-center justify-center">
                    <Ionicons name="briefcase" size={24} color="#059669" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-lg font-semibold text-neutral-900">
                      Ofrezco servicios
                    </Text>
                    <Text className="text-sm text-neutral-500 mt-0.5">
                      Quiero ganar dinero con mis habilidades
                    </Text>
                  </View>
                  {userType === 'provider' && (
                    <Ionicons name="checkmark-circle" size={24} color="#059669" />
                  )}
                </View>
              </Pressable>

              <View className="mt-8">
                <Button title="Continuar" onPress={() => setStep(2)} />
              </View>
            </View>
          )}

          {step === 2 && (
            <View>
              <Text className="text-2xl font-bold text-neutral-900">
                Crea tu cuenta
              </Text>
              <Text className="text-base text-neutral-500 mt-2 mb-8">
                Solo necesitamos lo básico. Podrás completar tu perfil después.
              </Text>

              <View className="gap-4">
                <Input
                  label="Nombre completo"
                  placeholder="Juan Pérez"
                  icon="person"
                  value={fullName}
                  onChangeText={setFullName}
                />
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
                  label="Teléfono"
                  placeholder="+502 5555-0000"
                  icon="call"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
                <Input
                  label="Contraseña"
                  placeholder="Mínimo 8 caracteres"
                  icon="lock-closed"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />

                <Button
                  title="Crear Cuenta"
                  onPress={handleRegister}
                  loading={loading}
                />

                <Text className="text-xs text-neutral-400 text-center mt-2 leading-4">
                  Al registrarte, aceptas nuestros Términos de Servicio y Política de
                  Privacidad.
                </Text>
              </View>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
