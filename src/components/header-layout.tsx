import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, Text, View } from "react-native";

export default function Header() {
  return (
    <View className="h-14 bg-surface flex-row items-center justify-between px-6 border-b border-outline-variant">
      <Pressable className="w-10 h-10 items-center justify-center">
        <Ionicons name="menu" size={24} color="#1f1b15" />
      </Pressable>
      <View className="flex-1 items-center">
        <Text className="text-[22px] font-bold font-serif text-primary">
          Vivencias
        </Text>
      </View>
      <Pressable className="w-10 h-10 items-center justify-center">
        <Ionicons name="notifications-outline" size={24} color="#1f1b15" />
        <View className="absolute top-1 right-0.5 w-4 h-4 bg-error rounded-full items-center justify-center">
          <Text className="text-[10px] font-semibold text-on-error">3</Text>
        </View>
      </Pressable>
    </View>
  );
}
