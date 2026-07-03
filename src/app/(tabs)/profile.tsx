import { Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-surface items-center justify-center p-6">
      <Text className="text-2xl font-bold font-serif text-on-surface mb-2">Mi Perfil</Text>
      <Text className="text-base text-on-surface-variant">Gestiona tu cuenta</Text>
    </View>
  );
}
