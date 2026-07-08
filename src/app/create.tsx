import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const TAGS = ["Gratitude", "Travel", "Reflection"];

export default function CreateScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>(["Gratitude"]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <View className="flex-1 bg-surface">
      {/* Header */}
      <View className="sticky top-0 z-50 bg-surface/90 mt-16">
        <View className="flex-row justify-between items-center px-gutter h-16 w-full max-w-[720px] mx-auto">
          <TouchableOpacity
            onPress={() => router.back()}
            className="flex-row items-center gap-2"
          >
            <MaterialIcons name="close" size={24} color="#54433e" />
            <Text className="font-sans text-sm text-on-surface-variant">
              Cancel
            </Text>
          </TouchableOpacity>

          <Text className="font-sans text-xs font-semibold text-on-surface-variant uppercase tracking-widest opacity-60">
            New Entry
          </Text>

          <TouchableOpacity className="bg-primary-container px-6 py-2 rounded-full">
            <Text className="font-sans text-sm text-on-primary-container font-medium">
              Save
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          maxWidth: 720,
          alignSelf: "center",
          width: "100%",
        }}
      >
        <View className="px-gutter pb-24 pt-8">
          {/* Date Header */}
          <View className="flex-row justify-center mb-8">
            <Pressable className="flex-row items-center gap-2">
              <MaterialIcons name="calendar-today" size={18} color="#54433e" />
              <Text className="font-sans text-sm text-on-surface-variant/60 border-b border-dashed border-outline-variant">
                {currentDate}
              </Text>
            </Pressable>
          </View>

          {/* Title Field */}
          <View className="mb-6">
            <TextInput
              className="w-full bg-transparent text-on-surface font-serif text-2xl leading-10"
              placeholder="Title"
              placeholderTextColor="#dac1ba"
              value={title}
              onChangeText={setTitle}
            />
          </View>

          {/* Tag Selector */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-4 pb-6"
            contentContainerStyle={{ gap: 12 }}
          >
            {TAGS.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <TouchableOpacity
                  key={tag}
                  onPress={() => toggleTag(tag)}
                  className={`flex-row items-center gap-1.5 px-4 py-1.5 rounded-full ${
                    isSelected
                      ? "bg-secondary-container"
                      : "bg-surface-container"
                  }`}
                >
                  {isSelected && (
                    <MaterialIcons
                      name="sell"
                      size={16}
                      color={isSelected ? "#566954" : "#54433e"}
                    />
                  )}
                  <Text
                    className={`font-sans text-sm ${
                      isSelected
                        ? "text-on-secondary-container"
                        : "text-on-surface-variant"
                    }`}
                  >
                    {tag}
                  </Text>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity className="flex-row items-center gap-1 px-4 py-1.5 border border-outline-variant rounded-full">
              <MaterialIcons name="add" size={16} color="#54433e" />
              <Text className="font-sans text-sm text-on-surface-variant">
                New Tag
              </Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Writing Area */}
          <View className="relative">
            <TextInput
              className="w-full min-h-[400px] bg-transparent text-on-surface font-serif text-lg leading-[30px] lined-paper"
              placeholder="Start writing your story..."
              placeholderTextColor="#dac1ba80"
              value={content}
              onChangeText={setContent}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Photo Attachment Grid */}
          <View className="mt-8 flex-row flex-wrap gap-4">
            {/* Add Photo Button */}
            <TouchableOpacity className="w-[48%] aspect-square rounded-2xl bg-surface-container-low items-center justify-center border-2 border-dashed border-outline-variant/30">
              <MaterialIcons name="add-a-photo" size={32} color="#94493166" />
              <Text className="font-sans text-sm text-on-surface-variant/50 mt-2">
                Add Photos
              </Text>
            </TouchableOpacity>

            {/* Placeholder for existing image */}
            <View className="w-[48%] aspect-square rounded-2xl overflow-hidden bg-surface-container">
              <View className="w-full h-full bg-surface-container-high items-center justify-center">
                <MaterialIcons name="image" size={40} color="#dac1ba" />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
