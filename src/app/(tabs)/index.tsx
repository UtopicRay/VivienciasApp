import JournalCard from "@/components/journal-card";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { db } from "../../../db";
import { entries } from "../../../db/schema";

export default function HomeScreen() {
  const { data } = useLiveQuery(
    db
      .select({
        id: entries.id,
        title: entries.title,
        content: entries.content,
        entryDate: entries.entryDate,
        createdAt: entries.createdAt,
      })
      .from(entries)
      .orderBy(entries.entryDate),
  );
  const router = useRouter();
  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Welcome Header */}
        <View className="px-6 pt-8 pb-4">
          <Text className="text-xs font-semibold font-sans text-primary uppercase tracking-widest mb-2">
            Recent Memories
          </Text>
          <View className="flex-row justify-between items-end">
            <Text className="text-2xl font-semibold font-serif text-on-surface">
              Timeline
            </Text>
            <Pressable className="flex-row items-center gap-1">
              <Text className="text-sm font-medium font-sans text-on-surface-variant">
                Filter
              </Text>
              <Ionicons name="filter" size={18} color="#54433e" />
            </Pressable>
          </View>
        </View>

        {/* Entry List */}
        <View className="px-6 gap-6">
          {data && data.length > 0 ? (
            data.map((entry) => (
              <JournalCard
                key={entry.id}
                date={entry.entryDate}
                title={entry.title}
                excerpt={
                  entry.content.slice(0, 120) +
                  (entry.content.length > 120 ? "..." : "")
                }
                tags={[]}
                image=""
              />
            ))
          ) : (
            <View className="py-12 items-center">
              <Ionicons name="book-outline" size={48} color="#9e8e82" />
              <Text className="text-lg font-sans text-on-surface-variant mt-4">
                No entries yet
              </Text>
              <Text className="text-sm font-sans text-on-surface-variant mt-1">
                Tap + to create your first memory
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* FAB */}
      <Pressable
        onPress={() => {
          router.push("/create");
        }}
        className="absolute bottom-8 right-8 w-16 h-16 rounded-full bg-primary-container items-center justify-center shadow-lg"
      >
        <Ionicons name="add" size={32} color="#551905" />
      </Pressable>
    </View>
  );
}
