import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, ScrollView, Text, View } from "react-native";
import JournalCard from "@/components/journal-card";
import { journalEntries } from "@/const";

export default function HomeScreen() {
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
          {journalEntries.map((entry) => (
            <JournalCard
              key={entry.id}
              date={entry.date}
              title={entry.title}
              excerpt={entry.excerpt}
              tags={entry.tags}
              image={entry.image}
            />
          ))}
        </View>
      </ScrollView>

      {/* FAB */}
      <Pressable className="absolute bottom-8 right-8 w-16 h-16 rounded-full bg-primary-container items-center justify-center shadow-lg">
        <Ionicons name="add" size={32} color="#551905" />
      </Pressable>
    </View>
  );
}
