import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  Pressable,
  View,
  FlatList,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import EmptyState from "@/components/empty-state";
import { SEARCH_CATEGORIES } from "@/const";

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Memories");

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Search Bar */}
        <View className="px-6 pt-6 pb-4">
          <View className="flex-row items-center bg-surface-container-high rounded-2xl px-4 py-3.5">
            <Ionicons name="search" size={20} color="#87736d" />
            <TextInput
              className="flex-1 ml-3 text-base font-sans text-on-surface"
              placeholder="Search your memories..."
              placeholderTextColor="#87736d"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Date Range Section */}
        <View className="px-6 pb-5">
          <Text className="text-xs font-semibold font-sans text-on-surface-variant uppercase tracking-wider mb-3">
            Date Range
          </Text>
          <View className="flex-row items-center gap-3">
            <Pressable className="flex-1 flex-row items-center justify-between bg-surface-container-high rounded-2xl px-4 py-3.5">
              <Text className="text-sm font-sans text-on-surface">
                From 12 Oct 2023
              </Text>
              <Ionicons
                name="calendar-outline"
                size={18}
                color="#54433e"
              />
            </Pressable>

            <Text className="text-base text-outline">/</Text>

            <Pressable className="flex-1 flex-row items-center justify-between bg-surface-container-high rounded-2xl px-4 py-3.5">
              <Text className="text-sm font-sans text-on-surface-variant">
                To Present
              </Text>
              <Ionicons
                name="calendar-outline"
                size={18}
                color="#54433e"
              />
            </Pressable>
          </View>
        </View>

        {/* Categories Section */}
        <View className="pb-5">
          <Text className="text-xs font-semibold font-sans text-on-surface-variant uppercase tracking-wider px-6 mb-3">
            Categories
          </Text>
          <FlatList
            data={SEARCH_CATEGORIES}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => setSelectedCategory(item)}
                className={`px-5 py-2.5 rounded-full mr-2.5 ${
                  selectedCategory === item
                    ? "bg-secondary-container"
                    : "bg-surface-container-high"
                }`}
              >
                <Text
                  className={`text-sm font-medium font-sans ${
                    selectedCategory === item
                      ? "text-on-secondary-container"
                      : "text-on-surface-variant"
                  }`}
                >
                  {item}
                </Text>
              </Pressable>
            )}
          />
        </View>

        {/* Empty State */}
        <EmptyState
          onClearFilters={() => {
            setSearchQuery("");
            setSelectedCategory("All Memories");
          }}
        />
      </ScrollView>
    </View>
  );
}
