import { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BookingCard } from '@/components/ui/BookingCard';
import { MOCK_BOOKINGS } from '@/lib/mock-data';
import type { BookingStatus } from '@/types/database';

type TabFilter = 'active' | 'completed' | 'all';

const TAB_FILTERS: { key: TabFilter; label: string }[] = [
  { key: 'active', label: 'Activos' },
  { key: 'completed', label: 'Completados' },
  { key: 'all', label: 'Todos' },
];

const ACTIVE_STATUSES: BookingStatus[] = ['pending', 'accepted', 'in_progress'];

export default function BookingsScreen() {
  const [activeTab, setActiveTab] = useState<TabFilter>('active');

  const filteredBookings = MOCK_BOOKINGS.filter((b) => {
    if (activeTab === 'active') return ACTIVE_STATUSES.includes(b.status);
    if (activeTab === 'completed') return b.status === 'completed';
    return true;
  });

  return (
    <View className="flex-1 bg-neutral-50">
      {/* Tab Filter */}
      <View className="flex-row bg-white border-b border-neutral-100 px-4 py-2">
        {TAB_FILTERS.map((tab) => (
          <Pressable
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            className={`flex-1 py-2.5 rounded-lg items-center ${
              activeTab === tab.key ? 'bg-primary-600' : ''
            }`}
          >
            <Text
              className={`text-sm font-semibold ${
                activeTab === tab.key ? 'text-white' : 'text-neutral-500'
              }`}
            >
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Bookings List */}
      <FlatList
        data={filteredBookings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookingCard booking={item} />}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <View className="items-center py-16">
            <Ionicons name="calendar-outline" size={48} color="#D4D4D4" />
            <Text className="text-base text-neutral-400 mt-3">
              No tienes servicios {activeTab === 'active' ? 'activos' : 'completados'}
            </Text>
            <Text className="text-sm text-neutral-300 mt-1">
              Explora y contrata un servicio
            </Text>
          </View>
        }
      />
    </View>
  );
}
