import { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const DISPUTE_REASONS = [
  'Servicio no realizado',
  'Servicio incompleto',
  'Calidad deficiente',
  'Cobro incorrecto',
  'Comportamiento inapropiado',
  'Daños a propiedad',
  'Otro',
];

export default function DisputeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!selectedReason) {
      Alert.alert('Error', 'Selecciona un motivo para la disputa');
      return;
    }
    if (description.trim().length < 20) {
      Alert.alert('Error', 'La descripción debe tener al menos 20 caracteres');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      Alert.alert(
        'Disputa Registrada',
        'Tu reclamación ha sido registrada. Un mediador revisará tu caso en las próximas 24 horas. Recibirás una notificación con la resolución.',
        [{ text: 'Entendido', onPress: () => router.back() }]
      );
    }, 1500);
  };

  return (
    <ScrollView className="flex-1 bg-white" contentContainerStyle={{ padding: 16 }}>
      <View className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
        <View className="flex-row items-center gap-2">
          <Ionicons name="warning" size={20} color="#EF4444" />
          <Text className="text-sm font-semibold text-red-800">
            Panel de Resolución de Disputas
          </Text>
        </View>
        <Text className="text-xs text-red-700 mt-2 leading-4">
          Las disputas se revisan por nuestro equipo de mediación. Los fondos en
          garantía permanecerán retenidos hasta que se resuelva el caso. Asegúrate
          de incluir toda la evidencia relevante.
        </Text>
      </View>

      {/* Reason Selection */}
      <Text className="text-base font-bold text-neutral-900 mb-3">
        Motivo de la disputa
      </Text>
      <View className="gap-2 mb-6">
        {DISPUTE_REASONS.map((reason) => (
          <View
            key={reason}
            className={`flex-row items-center p-3 rounded-xl border ${
              selectedReason === reason
                ? 'border-primary-500 bg-primary-50'
                : 'border-neutral-200 bg-white'
            }`}
            onTouchEnd={() => setSelectedReason(reason)}
          >
            <View
              className={`w-5 h-5 rounded-full border-2 items-center justify-center mr-3 ${
                selectedReason === reason
                  ? 'border-primary-600 bg-primary-600'
                  : 'border-neutral-300'
              }`}
            >
              {selectedReason === reason && (
                <Ionicons name="checkmark" size={12} color="#fff" />
              )}
            </View>
            <Text
              className={`text-sm ${
                selectedReason === reason
                  ? 'text-primary-800 font-medium'
                  : 'text-neutral-700'
              }`}
            >
              {reason}
            </Text>
          </View>
        ))}
      </View>

      {/* Description */}
      <Text className="text-base font-bold text-neutral-900 mb-2">
        Descripción detallada
      </Text>
      <Input
        placeholder="Describe el problema con el mayor detalle posible..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={5}
        style={{ height: 120, textAlignVertical: 'top' }}
      />
      <Text className="text-xs text-neutral-400 mt-1 mb-4">
        Mínimo 20 caracteres ({description.length}/20)
      </Text>

      {/* Evidence Upload */}
      <Text className="text-base font-bold text-neutral-900 mb-2">
        Evidencia (opcional)
      </Text>
      <View className="flex-row gap-3 mb-6">
        <View
          className="w-20 h-20 rounded-xl border-2 border-dashed border-neutral-300 items-center justify-center"
          onTouchEnd={() =>
            Alert.alert('Foto', 'Cámara/galería para evidencia (demo simulado)')
          }
        >
          <Ionicons name="camera" size={24} color="#A3A3A3" />
          <Text className="text-xs text-neutral-400 mt-1">Foto</Text>
        </View>
        <View
          className="w-20 h-20 rounded-xl border-2 border-dashed border-neutral-300 items-center justify-center"
          onTouchEnd={() =>
            Alert.alert('Documento', 'Subir documento de evidencia (demo simulado)')
          }
        >
          <Ionicons name="document" size={24} color="#A3A3A3" />
          <Text className="text-xs text-neutral-400 mt-1">Archivo</Text>
        </View>
      </View>

      {/* Submit */}
      <Button
        title="Enviar Reclamación"
        onPress={handleSubmit}
        variant="danger"
        loading={submitting}
      />

      <Text className="text-xs text-neutral-400 text-center mt-4 leading-4">
        Al enviar, un mediador humano revisará tu caso. El tiempo promedio de
        resolución es de 24-48 horas.
      </Text>
    </ScrollView>
  );
}
