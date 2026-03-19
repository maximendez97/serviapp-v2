import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Category } from '@/types/database';

interface CategoryChipProps {
  category: Category;
  isSelected: boolean;
  onPress: () => void;
}

export function CategoryChip({ category, isSelected, onPress }: CategoryChipProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`
        flex-row items-center gap-2 px-4 py-2.5 rounded-full border mr-2
        ${isSelected ? 'bg-primary-600 border-primary-600' : 'bg-white border-neutral-200'}
      `}
    >
      <Ionicons
        name={category.icon as any}
        size={16}
        color={isSelected ? '#fff' : '#525252'}
      />
      <Text
        className={`text-sm font-medium ${isSelected ? 'text-white' : 'text-neutral-600'}`}
      >
        {category.name}
      </Text>
    </Pressable>
  );
}
