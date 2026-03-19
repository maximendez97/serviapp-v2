import { View, Text, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MOCK_BOOKINGS } from '@/lib/mock-data';
import { formatCurrency, timeAgo } from '@/lib/utils';
import { BOOKING_STATUS_LABELS, TRANSACTION_STATUS_LABELS } from '@/lib/constants';

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const booking = MOCK_BOOKINGS.find((b) => b.id === id);
  if (!booking) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Ionicons name="alert-circle" size={48} color="#D4D4D4" />
        <Text className="text-neutral-400 mt-2">Contratación no encontrada</Text>
      </View>
    );
  }

  const provider = booking.provider!;
  const tx = booking.transaction;

  const handleConfirmCompletion = () => {
    Alert.alert(
      'Confirmar Finalización',
      'Al confirmar, se liberará el pago al proveedor. ¿El servicio fue completado satisfactoriamente?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar y Pagar',
          onPress: () => {
            Alert.alert('Pago Liberado', 'El pago ha sido liberado al proveedor. ¡Gracias por usar ServiAPP!');
          },
        },
      ]
    );
  };

  const handleDispute = () => {
    Alert.alert(
      'Abrir Disputa',
      '¿Deseas reportar un problema con este servicio? Se abrirá un caso de mediación.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Reportar',
          style: 'destructive',
          onPress: () => router.push(`/dispute/${booking.id}`),
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Status Banner */}
        <View className="bg-primary-50 px-4 py-4">
          <View className="flex-row items-center gap-2">
            <Ionicons
              name={booking.status === 'completed' ? 'checkmark-circle' : 'time'}
              size={24}
              color={booking.status === 'completed' ? '#10B981' : '#2563EB'}
            />
            <Text className="text-lg font-bold text-primary-800">
              {BOOKING_STATUS_LABELS[booking.status]}
            </Text>
          </View>
          {tx && (
            <Text className="text-sm text-primary-600 mt-1">
              Pago: {TRANSACTION_STATUS_LABELS[tx.status]}
            </Text>
          )}
        </View>

        {/* Provider */}
        <View className="px-4 py-4 flex-row items-center gap-3 border-b border-neutral-100">
          <Avatar uri={provider.avatar_url} name={provider.full_name} size={48} />
          <View className="flex-1">
            <Text className="text-base font-semibold text-neutral-900">
              {provider.full_name}
            </Text>
            <Text className="text-sm text-neutral-500">{provider.address}</Text>
          </View>
          <Button
            title="Chat"
            variant="outline"
            fullWidth={false}
            onPress={() => router.push('/chat/c1')}
            icon={<Ionicons name="chatbubble" size={14} color="#2563EB" />}
          />
        </View>

        {/* Service Info */}
        <View className="px-4 py-4 border-b border-neutral-100">
          <Text className="text-lg font-bold text-neutral-900">
            {booking.service?.title}
          </Text>
          {booking.notes && (
            <Text className="text-sm text-neutral-600 mt-2">{booking.notes}</Text>
          )}
        </View>

        {/* Payment Details */}
        <View className="px-4 py-4 border-b border-neutral-100">
          <Text className="text-base font-bold text-neutral-900 mb-3">
            Detalle de Pago
          </Text>
          {tx && (
            <View className="bg-neutral-50 rounded-xl p-4">
              <View className="flex-row justify-between mb-2">
                <Text className="text-sm text-neutral-600">Servicio</Text>
                <Text className="text-sm font-medium text-neutral-900">
                  {formatCurrency(tx.amount)}
                </Text>
              </View>
              <View className="flex-row justify-between mb-2">
                <Text className="text-sm text-neutral-600">Comisión ServiAPP (10%)</Text>
                <Text className="text-sm font-medium text-neutral-500">
                  -{formatCurrency(tx.platform_fee)}
                </Text>
              </View>
              <View className="h-px bg-neutral-200 my-2" />
              <View className="flex-row justify-between">
                <Text className="text-sm font-bold text-neutral-900">Pago al proveedor</Text>
                <Text className="text-sm font-bold text-accent-600">
                  {formatCurrency(tx.provider_payout)}
                </Text>
              </View>

              <View className="flex-row items-center gap-2 mt-3 pt-3 border-t border-neutral-200">
                <Ionicons name="shield-checkmark" size={16} color="#10B981" />
                <Text className="text-xs text-accent-600">
                  {tx.status === 'held'
                    ? 'Fondos retenidos en garantía hasta confirmación'
                    : tx.status === 'released'
                      ? 'Fondos liberados al proveedor'
                      : tx.status === 'refunded'
                        ? 'Fondos reembolsados al cliente'
                        : 'Procesando pago'}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Timeline */}
        <View className="px-4 py-4">
          <Text className="text-base font-bold text-neutral-900 mb-3">
            Historial
          </Text>
          <View className="gap-3">
            <TimelineItem
              icon="create"
              label="Servicio solicitado"
              time={timeAgo(booking.created_at)}
            />
            {booking.scheduled_at && (
              <TimelineItem
                icon="calendar"
                label="Agendado"
                time={new Date(booking.scheduled_at).toLocaleString('es-GT')}
              />
            )}
            {booking.started_at && (
              <TimelineItem
                icon="play"
                label="Servicio iniciado"
                time={timeAgo(booking.started_at)}
              />
            )}
            {booking.completed_at && (
              <TimelineItem
                icon="checkmark-circle"
                label="Servicio completado"
                time={timeAgo(booking.completed_at)}
                success
              />
            )}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      {booking.status === 'in_progress' && (
        <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-4 py-4 gap-2">
          <Button title="Confirmar Finalización" onPress={handleConfirmCompletion} variant="secondary" />
          <Button title="Reportar Problema" onPress={handleDispute} variant="ghost" />
        </View>
      )}
    </View>
  );
}

function TimelineItem({
  icon,
  label,
  time,
  success,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  time: string;
  success?: boolean;
}) {
  return (
    <View className="flex-row items-center gap-3">
      <View
        className={`w-8 h-8 rounded-full items-center justify-center ${
          success ? 'bg-accent-100' : 'bg-neutral-100'
        }`}
      >
        <Ionicons name={icon} size={16} color={success ? '#10B981' : '#525252'} />
      </View>
      <View className="flex-1">
        <Text className="text-sm font-medium text-neutral-800">{label}</Text>
        <Text className="text-xs text-neutral-400">{time}</Text>
      </View>
    </View>
  );
}
