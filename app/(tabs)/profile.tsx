import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MOCK_CURRENT_USER } from '@/lib/mock-data';

const KYC_LABELS: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'default' }> = {
  verified: { label: 'Verificado', variant: 'success' },
  pending: { label: 'Pendiente', variant: 'warning' },
  rejected: { label: 'Rechazado', variant: 'danger' },
  none: { label: 'Sin verificar', variant: 'default' },
};

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress: () => void;
  danger?: boolean;
}

function MenuItem({ icon, title, subtitle, onPress, danger }: MenuItemProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center py-3.5 px-4 active:bg-neutral-50"
    >
      <View className={`w-9 h-9 rounded-full items-center justify-center ${danger ? 'bg-red-50' : 'bg-primary-50'}`}>
        <Ionicons name={icon} size={18} color={danger ? '#EF4444' : '#2563EB'} />
      </View>
      <View className="flex-1 ml-3">
        <Text className={`text-base font-medium ${danger ? 'text-red-600' : 'text-neutral-900'}`}>
          {title}
        </Text>
        {subtitle && (
          <Text className="text-xs text-neutral-400 mt-0.5">{subtitle}</Text>
        )}
      </View>
      <Ionicons name="chevron-forward" size={18} color="#D4D4D4" />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const user = MOCK_CURRENT_USER;
  const kyc = KYC_LABELS[user.kyc_status];

  return (
    <ScrollView className="flex-1 bg-neutral-50">
      {/* Profile Header */}
      <View className="bg-white px-4 py-6 items-center border-b border-neutral-100">
        <Avatar uri={user.avatar_url} name={user.full_name} size={80} />
        <Text className="text-xl font-bold text-neutral-900 mt-3">
          {user.full_name}
        </Text>
        <Text className="text-sm text-neutral-500 mt-0.5">{user.email}</Text>

        <View className="flex-row items-center gap-2 mt-3">
          <Badge label={user.role === 'client' ? 'Cliente' : 'Proveedor'} variant="info" />
          <Badge label={kyc.label} variant={kyc.variant} />
        </View>
      </View>

      {/* KYC Banner */}
      {user.kyc_status === 'none' && (
        <View className="mx-4 mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <View className="flex-row items-start gap-3">
            <Ionicons name="shield-checkmark" size={24} color="#F59E0B" />
            <View className="flex-1">
              <Text className="text-sm font-semibold text-yellow-800">
                Verifica tu identidad
              </Text>
              <Text className="text-xs text-yellow-700 mt-1">
                Completa la verificación KYC para poder contratar y ofrecer servicios con confianza.
              </Text>
              <Pressable
                onPress={() => Alert.alert('KYC', 'Flujo de verificación KYC (demo simulado)')}
                className="mt-2"
              >
                <Text className="text-sm font-semibold text-yellow-900 underline">
                  Verificar ahora
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}

      {/* Menu Sections */}
      <View className="mt-4 bg-white border-y border-neutral-100">
        <MenuItem
          icon="person-circle"
          title="Editar Perfil"
          subtitle="Nombre, foto, dirección"
          onPress={() => Alert.alert('Editar Perfil', 'Pantalla de edición (próximamente)')}
        />
        <View className="h-px bg-neutral-50 mx-4" />
        <MenuItem
          icon="shield-checkmark"
          title="Verificación KYC"
          subtitle={kyc.label}
          onPress={() => Alert.alert('KYC', 'Flujo de verificación KYC (demo simulado)')}
        />
        <View className="h-px bg-neutral-50 mx-4" />
        <MenuItem
          icon="card"
          title="Métodos de Pago"
          subtitle="Tarjetas y billeteras"
          onPress={() => Alert.alert('Pagos', 'Gestión de métodos de pago (demo simulado)')}
        />
      </View>

      <View className="mt-4 bg-white border-y border-neutral-100">
        <MenuItem
          icon="star"
          title="Mis Reseñas"
          subtitle="Reseñas que has dado y recibido"
          onPress={() => Alert.alert('Reseñas', 'Historial de reseñas (próximamente)')}
        />
        <View className="h-px bg-neutral-50 mx-4" />
        <MenuItem
          icon="flag"
          title="Mis Disputas"
          subtitle="Reclamos y resoluciones"
          onPress={() => Alert.alert('Disputas', 'Panel de disputas (próximamente)')}
        />
      </View>

      <View className="mt-4 bg-white border-y border-neutral-100">
        <MenuItem
          icon="settings"
          title="Configuración"
          subtitle="Notificaciones, privacidad"
          onPress={() => Alert.alert('Config', 'Configuración (próximamente)')}
        />
        <View className="h-px bg-neutral-50 mx-4" />
        <MenuItem
          icon="help-circle"
          title="Soporte"
          subtitle="Centro de ayuda 24/7"
          onPress={() => Alert.alert('Soporte', 'Chat de soporte (próximamente)')}
        />
      </View>

      <View className="mt-4 mb-8 bg-white border-y border-neutral-100">
        <MenuItem
          icon="log-out"
          title="Cerrar Sesión"
          onPress={() => Alert.alert('Sesión', '¿Cerrar sesión?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Cerrar', style: 'destructive', onPress: () => {} },
          ])}
          danger
        />
      </View>

      <Text className="text-center text-xs text-neutral-300 mb-6">
        ServiAPP v1.0.0 (Demo)
      </Text>
    </ScrollView>
  );
}
