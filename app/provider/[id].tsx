import { View, Text, ScrollView, FlatList, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '@/components/ui/Avatar';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { Button } from '@/components/ui/Button';
import { MOCK_PROVIDERS, MOCK_SERVICES, MOCK_REVIEWS } from '@/lib/mock-data';

export default function ProviderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const provider = MOCK_PROVIDERS.find((p) => p.id === id);
  if (!provider) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Ionicons name="alert-circle" size={48} color="#D4D4D4" />
        <Text className="text-neutral-400 mt-2">Proveedor no encontrado</Text>
      </View>
    );
  }

  const providerServices = MOCK_SERVICES.filter((s) => s.provider_id === provider.id);
  const providerReviews = MOCK_REVIEWS.filter((r) => r.reviewee_id === provider.id);

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Header */}
      <View className="items-center py-6 px-4 border-b border-neutral-100">
        <Avatar uri={provider.avatar_url} name={provider.full_name} size={80} />
        <Text className="text-xl font-bold text-neutral-900 mt-3">
          {provider.full_name}
        </Text>
        <View className="flex-row items-center gap-2 mt-1">
          <StarRating rating={provider.rating_score} size={16} />
          <Text className="text-sm text-neutral-500">
            {provider.rating_score.toFixed(1)} ({provider.total_reviews})
          </Text>
        </View>
        <View className="flex-row items-center gap-1 mt-1">
          <Ionicons name="location" size={14} color="#A3A3A3" />
          <Text className="text-sm text-neutral-400">{provider.address}</Text>
        </View>
        <View className="flex-row gap-2 mt-3">
          {provider.kyc_status === 'verified' && (
            <Badge label="Identidad Verificada" variant="success" />
          )}
          <Badge
            label={provider.is_available ? 'Disponible' : 'No Disponible'}
            variant={provider.is_available ? 'success' : 'default'}
          />
        </View>
      </View>

      {/* Stats */}
      <View className="flex-row py-4 border-b border-neutral-100">
        <View className="flex-1 items-center">
          <Text className="text-2xl font-bold text-neutral-900">{provider.total_reviews}</Text>
          <Text className="text-xs text-neutral-400">Reseñas</Text>
        </View>
        <View className="w-px bg-neutral-100" />
        <View className="flex-1 items-center">
          <Text className="text-2xl font-bold text-neutral-900">
            {provider.bayesian_score.toFixed(1)}
          </Text>
          <Text className="text-xs text-neutral-400">Score Confianza</Text>
        </View>
        <View className="w-px bg-neutral-100" />
        <View className="flex-1 items-center">
          <Text className="text-2xl font-bold text-neutral-900">
            {providerServices.length}
          </Text>
          <Text className="text-xs text-neutral-400">Servicios</Text>
        </View>
      </View>

      {/* Bio */}
      <View className="px-4 py-4 border-b border-neutral-100">
        <Text className="text-base font-bold text-neutral-900 mb-2">Acerca de</Text>
        <Text className="text-sm text-neutral-600 leading-5">{provider.bio}</Text>
      </View>

      {/* Services */}
      <View className="px-4 py-4">
        <Text className="text-base font-bold text-neutral-900 mb-3">
          Servicios Ofrecidos
        </Text>
        {providerServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </View>

      {/* Reviews */}
      <View className="px-4 py-4 mb-8">
        <Text className="text-base font-bold text-neutral-900 mb-3">
          Reseñas
        </Text>
        {providerReviews.length > 0 ? (
          providerReviews.map((review) => (
            <View key={review.id} className="bg-neutral-50 rounded-xl p-3 mb-2">
              <View className="flex-row items-center gap-2">
                <Avatar
                  uri={review.reviewer?.avatar_url}
                  name={review.reviewer?.full_name ?? '?'}
                  size={28}
                />
                <Text className="text-sm font-medium text-neutral-700">
                  {review.reviewer?.full_name}
                </Text>
                <StarRating rating={review.rating} size={12} />
              </View>
              {review.comment && (
                <Text className="text-sm text-neutral-600 mt-2">{review.comment}</Text>
              )}
            </View>
          ))
        ) : (
          <Text className="text-sm text-neutral-400">Aún no hay reseñas</Text>
        )}
      </View>
    </ScrollView>
  );
}
