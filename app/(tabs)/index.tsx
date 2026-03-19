import { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TextInput,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { CategoryChip } from '@/components/ui/CategoryChip';
import { MOCK_CATEGORIES, MOCK_SERVICES } from '@/lib/mock-data';

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredServices = useMemo(() => {
    let results = MOCK_SERVICES.filter((s) => s.is_active);

    if (selectedCategory) {
      results = results.filter((s) => s.category_id === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.provider?.full_name.toLowerCase().includes(q)
      );
    }

    return results;
  }, [searchQuery, selectedCategory]);

  return (
    <View className="flex-1 bg-neutral-50">
      {/* Search Bar */}
      <View className="bg-white px-4 pb-3 pt-2 border-b border-neutral-100">
        <View className="flex-row items-center bg-neutral-100 rounded-xl px-4 py-2.5">
          <Ionicons name="search" size={20} color="#A3A3A3" />
          <TextInput
            className="flex-1 text-base text-neutral-900 ml-2"
            placeholder="¿Qué servicio necesitas?"
            placeholderTextColor="#A3A3A3"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#A3A3A3" />
            </Pressable>
          )}
        </View>

        {/* Location indicator */}
        <Pressable className="flex-row items-center mt-2">
          <Ionicons name="location" size={14} color="#2563EB" />
          <Text className="text-xs text-primary-600 ml-1 font-medium">
            Zona 10, Ciudad de Guatemala
          </Text>
          <Ionicons name="chevron-down" size={12} color="#2563EB" />
        </Pressable>
      </View>

      {/* Categories */}
      <View className="py-3">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          <CategoryChip
            category={{ id: 'all', name: 'Todos', icon: 'grid', description: null, sort_order: 0 }}
            isSelected={selectedCategory === null}
            onPress={() => setSelectedCategory(null)}
          />
          {MOCK_CATEGORIES.map((cat) => (
            <CategoryChip
              key={cat.id}
              category={cat}
              isSelected={selectedCategory === cat.id}
              onPress={() =>
                setSelectedCategory(selectedCategory === cat.id ? null : cat.id)
              }
            />
          ))}
        </ScrollView>
      </View>

      {/* Results */}
      <FlatList
        data={filteredServices}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ServiceCard service={item} />}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        ListHeaderComponent={
          <Text className="text-sm text-neutral-500 mb-2">
            {filteredServices.length} servicio{filteredServices.length !== 1 ? 's' : ''} disponible{filteredServices.length !== 1 ? 's' : ''}
          </Text>
        }
        ListEmptyComponent={
          <View className="items-center py-16">
            <Ionicons name="search" size={48} color="#D4D4D4" />
            <Text className="text-base text-neutral-400 mt-3">
              No se encontraron servicios
            </Text>
            <Text className="text-sm text-neutral-300 mt-1">
              Intenta con otra categoría o búsqueda
            </Text>
          </View>
        }
      />
    </View>
  );
}
