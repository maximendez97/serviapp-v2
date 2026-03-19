import { View, Text, FlatList, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Avatar } from '@/components/ui/Avatar';
import { MOCK_CONVERSATIONS } from '@/lib/mock-data';
import { timeAgo, truncate } from '@/lib/utils';

export default function MessagesScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-neutral-50">
      <FlatList
        data={MOCK_CONVERSATIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const other = item.other_participant;
          return (
            <Pressable
              onPress={() => router.push(`/chat/${item.id}`)}
              className="flex-row items-center bg-white px-4 py-3.5 border-b border-neutral-50 active:bg-neutral-50"
            >
              <View className="relative">
                <Avatar
                  uri={other?.avatar_url}
                  name={other?.full_name ?? '?'}
                  size={50}
                />
                {(item.unread_count ?? 0) > 0 && (
                  <View className="absolute -top-1 -right-1 bg-primary-600 rounded-full w-5 h-5 items-center justify-center">
                    <Text className="text-white text-xs font-bold">
                      {item.unread_count}
                    </Text>
                  </View>
                )}
              </View>

              <View className="flex-1 ml-3">
                <View className="flex-row items-center justify-between">
                  <Text
                    className={`text-base ${
                      (item.unread_count ?? 0) > 0
                        ? 'font-bold text-neutral-900'
                        : 'font-medium text-neutral-700'
                    }`}
                    numberOfLines={1}
                  >
                    {other?.full_name}
                  </Text>
                  <Text className="text-xs text-neutral-400">
                    {item.last_message_at ? timeAgo(item.last_message_at) : ''}
                  </Text>
                </View>
                <Text
                  className={`text-sm mt-0.5 ${
                    (item.unread_count ?? 0) > 0
                      ? 'text-neutral-700 font-medium'
                      : 'text-neutral-400'
                  }`}
                  numberOfLines={1}
                >
                  {item.last_message ? truncate(item.last_message, 50) : 'Sin mensajes'}
                </Text>
              </View>

              <Ionicons name="chevron-forward" size={18} color="#D4D4D4" style={{ marginLeft: 8 }} />
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <View className="items-center py-16">
            <Ionicons name="chatbubbles-outline" size={48} color="#D4D4D4" />
            <Text className="text-base text-neutral-400 mt-3">
              Sin conversaciones
            </Text>
            <Text className="text-sm text-neutral-300 mt-1">
              Inicia un chat al contratar un servicio
            </Text>
          </View>
        }
      />
    </View>
  );
}
