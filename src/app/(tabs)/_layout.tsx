import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { Pressable, View, Text } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function Header() {
  return (
    <View className="h-14 bg-surface flex-row items-center justify-between px-6 border-b border-outline-variant">
      <Pressable className="w-10 h-10 items-center justify-center">
        <Ionicons name="menu" size={24} color="#1f1b15" />
      </Pressable>
      <View className="flex-1 items-center">
        <Text className="text-[22px] font-bold font-serif text-primary">Vivencias</Text>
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

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <GestureHandlerRootView className="flex-1 bg-surface">
      <Header />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#944931",
          tabBarInactiveTintColor: "#87736d",
          tabBarStyle: {
            backgroundColor: "#ffffff",
            borderTopColor: "#dac1ba",
            borderTopWidth: 1,
            height: 83 + insets.bottom,
            paddingTop: 8,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: "500",
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Inicio",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? "home" : "home-outline"} size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: "Buscar",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? "search" : "search-outline"} size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="create"
          options={{
            title: "Crear",
            tabBarIcon: ({ color, focused }) => (
              <View className="-mt-5">
                <Ionicons name={focused ? "add-circle" : "add-circle-outline"} size={48} color="#d67d61" />
              </View>
            ),
            tabBarLabel: () => null,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Perfil",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? "person" : "person-outline"} size={24} color={color} />
            ),
          }}
        />
      </Tabs>
    </GestureHandlerRootView>
  );
}
