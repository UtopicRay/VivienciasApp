import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { Stack } from "expo-router";
import { Text, View } from "react-native";
import { db } from "../../db";
import migrations from "../../drizzle/migrations";
import "../global.css";

export default function RootLayout() {
  const { success, error } = useMigrations(db, migrations);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Migration error: {error.message}</Text>
      </View>
    );
  }

  if (!success) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Initializing database...</Text>
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShadowVisible: false, headerShown: false }}
      />
      <Stack.Screen
        name="create"
        options={{ headerShadowVisible: false, headerShown: false }}
      ></Stack.Screen>
    </Stack>
  );
}
