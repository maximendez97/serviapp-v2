import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: number;
  color?: string;
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

export function StarRating({
  rating,
  maxStars = 5,
  size = 16,
  color = '#F59E0B',
  interactive = false,
  onRate,
}: StarRatingProps) {
  const stars = [];
  for (let i = 1; i <= maxStars; i++) {
    const iconName =
      i <= Math.floor(rating)
        ? 'star'
        : i <= rating + 0.5
          ? 'star-half'
          : 'star-outline';

    const star = (
      <Ionicons key={i} name={iconName} size={size} color={color} />
    );

    if (interactive && onRate) {
      stars.push(
        <Pressable key={i} onPress={() => onRate(i)}>
          {star}
        </Pressable>
      );
    } else {
      stars.push(star);
    }
  }

  return <View className="flex-row gap-0.5">{stars}</View>;
}
