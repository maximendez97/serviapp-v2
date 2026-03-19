import { View, TextInput, Text, type TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export function Input({ label, error, icon, ...props }: InputProps) {
  return (
    <View className="w-full">
      {label && (
        <Text className="text-sm font-medium text-neutral-700 mb-1.5">
          {label}
        </Text>
      )}
      <View
        className={`
          flex-row items-center bg-neutral-50 border rounded-xl px-4 py-3
          ${error ? 'border-red-500' : 'border-neutral-200'}
        `}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={error ? '#EF4444' : '#A3A3A3'}
            style={{ marginRight: 8 }}
          />
        )}
        <TextInput
          className="flex-1 text-base text-neutral-900"
          placeholderTextColor="#A3A3A3"
          {...props}
        />
      </View>
      {error && (
        <Text className="text-xs text-red-500 mt-1">{error}</Text>
      )}
    </View>
  );
}
