import { View, Text } from 'react-native';
import { Image } from 'expo-image';
import { getInitials } from '@/lib/utils';

interface AvatarProps {
  uri?: string | null;
  name: string;
  size?: number;
}

export function Avatar({ uri, name, size = 48 }: AvatarProps) {
  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
        contentFit="cover"
      />
    );
  }

  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className="bg-primary-500 items-center justify-center"
    >
      <Text
        style={{ fontSize: size * 0.38 }}
        className="text-white font-bold"
      >
        {getInitials(name)}
      </Text>
    </View>
  );
}
