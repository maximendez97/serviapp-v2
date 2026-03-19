import { View, Text } from 'react-native';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-neutral-200',
  success: 'bg-accent-100',
  warning: 'bg-yellow-100',
  danger: 'bg-red-100',
  info: 'bg-primary-100',
};

const variantTextStyles: Record<BadgeVariant, string> = {
  default: 'text-neutral-700',
  success: 'text-accent-800',
  warning: 'text-yellow-800',
  danger: 'text-red-800',
  info: 'text-primary-800',
};

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

export function Badge({ label, variant = 'default' }: BadgeProps) {
  return (
    <View className={`px-2.5 py-1 rounded-full ${variantStyles[variant]}`}>
      <Text className={`text-xs font-medium ${variantTextStyles[variant]}`}>
        {label}
      </Text>
    </View>
  );
}
