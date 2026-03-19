import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import type { Service } from '@/types/database';
import { formatCurrency } from '@/lib/utils';
import { Avatar } from './Avatar';
import { StarRating } from './StarRating';
import { Badge } from './Badge';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const router = useRouter();
  const priceLabel =
    service.price_type === 'quote'
      ? 'Solicitar cotización'
      : service.price_type === 'hourly'
        ? `${formatCurrency(service.price)}/hr`
        : formatCurrency(service.price);

  return (
    <Pressable
      onPress={() => router.push(`/service/${service.id}`)}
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
          uri={service.provider?.avatar_url}
          name={service.provider?.full_name ?? 'P'}
          size={48}
        />
        <View className="flex-1">
          <Text className="text-base font-semibold text-neutral-900" numberOfLines={1}>
            {service.title}
          </Text>
          <Text className="text-sm text-neutral-500 mt-0.5" numberOfLines={1}>
            {service.provider?.full_name}
          </Text>
          <Text className="text-sm text-neutral-400 mt-0.5" numberOfLines={2}>
            {service.description}
          </Text>

          <View className="flex-row items-center justify-between mt-3">
            <View className="flex-row items-center gap-2">
              {service.provider && (
                <>
                  <StarRating rating={service.provider.rating_score} size={14} />
                  <Text className="text-xs text-neutral-500">
                    ({service.provider.total_reviews})
                  </Text>
                </>
              )}
            </View>
            <Text className="text-base font-bold text-primary-600">
              {priceLabel}
            </Text>
          </View>

          <View className="flex-row items-center gap-2 mt-2">
            <Badge label={service.category?.name ?? ''} variant="info" />
            {service.provider?.is_available && (
              <Badge label="Disponible" variant="success" />
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
}
