import { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '@/components/ui/Avatar';
import { MOCK_MESSAGES, MOCK_CONVERSATIONS } from '@/lib/mock-data';
import type { Message } from '@/types/database';

const CURRENT_USER_ID = 'u1';

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [messages, setMessages] = useState<Message[]>(
    MOCK_MESSAGES[id] ?? []
  );
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const conversation = MOCK_CONVERSATIONS.find((c) => c.id === id);
  const otherParticipant = conversation?.other_participant;

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const newMessage: Message = {
      id: `m_${Date.now()}`,
      conversation_id: id,
      sender_id: CURRENT_USER_ID,
      content: inputText.trim(),
      type: 'text',
      read_at: null,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, newMessage]);
    setInputText('');

    setTimeout(() => {
      const reply: Message = {
        id: `m_${Date.now() + 1}`,
        conversation_id: id,
        sender_id: otherParticipant?.id ?? 'bot',
        content: getAutoReply(inputText.trim()),
        type: 'text',
        read_at: null,
        created_at: new Date().toISOString(),
        sender: otherParticipant ?? undefined,
      };
      setMessages((prev) => [...prev, reply]);
    }, 1500);
  };

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messages.length]);

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-neutral-50"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      {/* Chat Header */}
      {otherParticipant && (
        <View className="bg-white px-4 py-3 flex-row items-center gap-3 border-b border-neutral-100">
          <Avatar
            uri={otherParticipant.avatar_url}
            name={otherParticipant.full_name}
            size={36}
          />
          <View>
            <Text className="text-sm font-semibold text-neutral-900">
              {otherParticipant.full_name}
            </Text>
            <Text className="text-xs text-accent-500">
              {otherParticipant.is_available ? 'En línea' : 'Desconectado'}
            </Text>
          </View>
        </View>
      )}

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        contentContainerStyle={{ padding: 16, paddingBottom: 8 }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
      />

      {/* Input */}
      <View className="bg-white border-t border-neutral-100 px-4 py-3 flex-row items-end gap-2">
        <Pressable className="p-2">
          <Ionicons name="camera" size={22} color="#A3A3A3" />
        </Pressable>
        <View className="flex-1 bg-neutral-100 rounded-2xl px-4 py-2.5 max-h-24">
          <TextInput
            className="text-base text-neutral-900"
            placeholder="Escribe un mensaje..."
            placeholderTextColor="#A3A3A3"
            value={inputText}
            onChangeText={setInputText}
            multiline
            onSubmitEditing={sendMessage}
          />
        </View>
        <Pressable
          onPress={sendMessage}
          className={`p-2.5 rounded-full ${
            inputText.trim() ? 'bg-primary-600' : 'bg-neutral-200'
          }`}
        >
          <Ionicons
            name="send"
            size={18}
            color={inputText.trim() ? '#fff' : '#A3A3A3'}
          />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isOwn = message.sender_id === CURRENT_USER_ID;

  return (
    <View className={`mb-2 ${isOwn ? 'items-end' : 'items-start'}`}>
      <View
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
          isOwn
            ? 'bg-primary-600 rounded-br-sm'
            : 'bg-white border border-neutral-100 rounded-bl-sm'
        }`}
        style={
          !isOwn
            ? { shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 2, elevation: 1 }
            : undefined
        }
      >
        <Text className={`text-base ${isOwn ? 'text-white' : 'text-neutral-900'}`}>
          {message.content}
        </Text>
      </View>
      <Text className="text-xs text-neutral-400 mt-1 mx-1">
        {new Date(message.created_at).toLocaleTimeString('es-GT', {
          hour: '2-digit',
          minute: '2-digit',
        })}
      </Text>
    </View>
  );
}

function getAutoReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('precio') || lower.includes('costo') || lower.includes('cuanto'))
    return 'El precio depende del trabajo. ¿Podría enviarme fotos para darle un estimado más preciso?';
  if (lower.includes('hora') || lower.includes('cuando') || lower.includes('disponib'))
    return 'Estoy disponible mañana por la mañana, entre 8am y 12pm. ¿Le conviene?';
  if (lower.includes('gracias') || lower.includes('perfecto'))
    return '¡Con gusto! Estamos en contacto. 😊';
  return 'Entendido, déjeme revisarlo y le confirmo pronto.';
}
