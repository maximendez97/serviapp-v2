import { View, Text, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '@/components/ui/Avatar';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MOCK_SERVICES, MOCK_REVIEWS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const service = MOCK_SERVICES.find((s) => s.id === id);
  if (!service) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Ionicons name="alert-circle" size={48} color="#D4D4D4" />
        <Text className="text-neutral-400 mt-2">Servicio no encontrado</Text>
      </View>
    );
  }

  const provider = service.provider!;
  const priceLabel =
    service.price_type === 'quote'
      ? 'Solicitar cotización'
      : service.price_type === 'hourly'
        ? `${formatCurrency(service.price)}/hr`
        : formatCurrency(service.price);

  const providerReviews = MOCK_REVIEWS.filter((r) => r.reviewee_id === provider.id);

  const handleBook = () => {
    Alert.alert(
      'Contratar Servicio',
      `¿Deseas contratar "${service.title}" por ${priceLabel}?\n\nSe retendrá el pago en garantía (escrow) hasta que confirmes la finalización.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Contratar',
          onPress: () => {
            Alert.alert(
              'Servicio Contratado',
              'Tu pago ha sido retenido en garantía. El proveedor ha sido notificado.',
              [{ text: 'Ver mis servicios', onPress: () => router.push('/(tabs)/bookings') }]
            );
          },
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Provider Info */}
        <View className="px-4 py-5 flex-row items-center gap-3 border-b border-neutral-100">
          <Avatar uri={provider.avatar_url} name={provider.full_name} size={56} />
          <View className="flex-1">
            <Text className="text-lg font-bold text-neutral-900">
              {provider.full_name}
            </Text>
            <View className="flex-row items-center gap-2 mt-1">
              <StarRating rating={provider.rating_score} size={14} />
              <Text className="text-sm text-neutral-500">
                {provider.rating_score.toFixed(1)} ({provider.total_reviews} reseñas)
              </Text>
            </View>
            <View className="flex-row items-center gap-1 mt-1">
              <Ionicons name="location" size={12} color="#A3A3A3" />
              <Text className="text-xs text-neutral-400">{provider.address}</Text>
            </View>
          </View>
          {provider.kyc_status === 'verified' && (
            <View className="items-center">
              <Ionicons name="shield-checkmark" size={24} color="#10B981" />
              <Text className="text-xs text-accent-600 mt-0.5">Verificado</Text>
            </View>
          )}
        </View>

        {/* Service Details */}
        <View className="px-4 py-5 border-b border-neutral-100">
          <Text className="text-xl font-bold text-neutral-900">{service.title}</Text>
          <View className="flex-row items-center gap-2 mt-2">
            <Badge label={service.category?.name ?? ''} variant="info" />
            <Badge
              label={
                service.price_type === 'fixed'
                  ? 'Precio fijo'
                  : service.price_type === 'hourly'
                    ? 'Por hora'
                    : 'Cotización'
              }
              variant="default"
            />
          </View>
          <Text className="text-base text-neutral-600 mt-4 leading-6">
            {service.description}
          </Text>
        </View>

        {/* Price */}
        <View className="px-4 py-5 border-b border-neutral-100">
          <Text className="text-sm font-medium text-neutral-500">Precio</Text>
          <Text className="text-3xl font-bold text-primary-600 mt-1">{priceLabel}</Text>
          <View className="flex-row items-center gap-2 mt-2">
            <Ionicons name="shield" size={16} color="#10B981" />
            <Text className="text-sm text-accent-600">
              Pago protegido con garantía (escrow)
            </Text>
          </View>
        </View>

        {/* About Provider */}
        <View className="px-4 py-5 border-b border-neutral-100">
          <Text className="text-base font-bold text-neutral-900 mb-2">
            Sobre el proveedor
          </Text>
          <Text className="text-sm text-neutral-600 leading-5">
            {provider.bio}
          </Text>
          <View className="flex-row gap-4 mt-3">
            <View className="items-center">
              <Text className="text-lg font-bold text-neutral-900">
                {provider.total_reviews}
              </Text>
              <Text className="text-xs text-neutral-400">Reseñas</Text>
            </View>
            <View className="items-center">
              <Text className="text-lg font-bold text-neutral-900">
                {provider.bayesian_score.toFixed(2)}
              </Text>
              <Text className="text-xs text-neutral-400">Score</Text>
            </View>
            <View className="items-center">
              <Text className="text-lg font-bold text-neutral-900">
                {provider.is_available ? 'Sí' : 'No'}
              </Text>
              <Text className="text-xs text-neutral-400">Disponible</Text>
            </View>
          </View>
        </View>

        {/* Reviews */}
        <View className="px-4 py-5">
          <Text className="text-base font-bold text-neutral-900 mb-3">
            Reseñas recientes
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

      {/* Bottom CTA */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-4 py-4">
        <View className="flex-row items-center gap-3">
          <Button
            title="Enviar Mensaje"
            variant="outline"
            fullWidth={false}
            onPress={() => router.push('/chat/c1')}
            icon={<Ionicons name="chatbubble" size={16} color="#2563EB" />}
          />
          <View className="flex-1">
            <Button title="Contratar" onPress={handleBook} />
          </View>
        </View>
      </View>
    </View>
  );
}
