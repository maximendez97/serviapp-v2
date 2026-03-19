import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import type { Booking } from '@/types/database';
import { formatCurrency, timeAgo } from '@/lib/utils';
import { BOOKING_STATUS_LABELS, TRANSACTION_STATUS_LABELS } from '@/lib/constants';
import { Avatar } from './Avatar';
import { Badge } from './Badge';

const statusVariantMap: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  pending: 'warning',
  accepted: 'info',
  in_progress: 'info',
  completed: 'success',
  cancelled: 'default',
  disputed: 'danger',
};

interface BookingCardProps {
  booking: Booking;
}

export function BookingCard({ booking }: BookingCardProps) {
  const router = useRouter();
  const otherPerson = booking.provider;

  return (
    <Pressable
      onPress={() => router.push(`/booking/${booking.id}`)}
      className="bg-white rounded-2xl p-4 mb-3 border border-neutral-100 active:bg-neutral-50"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
      }}
    >
      <View className="flex-row items-start gap-3">
        <Avatar
          uri={otherPerson?.avatar_url}
          name={otherPerson?.full_name ?? '?'}
          size={44}
        />
        <View className="flex-1">
          <Text className="text-base font-semibold text-neutral-900" numberOfLines={1}>
            {booking.service?.title}
          </Text>
          <Text className="text-sm text-neutral-500">
            {otherPerson?.full_name}
          </Text>

          <View className="flex-row items-center justify-between mt-2">
            <Badge
              label={BOOKING_STATUS_LABELS[booking.status] ?? booking.status}
              variant={statusVariantMap[booking.status] ?? 'default'}
            />
            <Text className="text-base font-bold text-neutral-900">
              {formatCurrency(booking.price_agreed)}
            </Text>
          </View>

          {booking.transaction && (
            <View className="flex-row items-center mt-1.5">
              <Text className="text-xs text-neutral-400">
                Pago: {TRANSACTION_STATUS_LABELS[booking.transaction.status]}
              </Text>
            </View>
          )}

          <Text className="text-xs text-neutral-400 mt-1">
            {timeAgo(booking.created_at)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
