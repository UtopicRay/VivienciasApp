import { View, Text, Pressable, Image } from "react-native";

interface EmptyStateProps {
  onClearFilters?: () => void;
}

export default function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <View className="items-center px-8 pt-16">
      <View className="w-48 h-48 rounded-full bg-surface-container-high items-center justify-center mb-8">
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=400&fit=crop",
          }}
          className="w-40 h-40 rounded-full"
          resizeMode="cover"
        />
      </View>

      <Text className="text-2xl font-bold font-serif text-on-surface mb-3 text-center">
        No memories found
      </Text>

      <Text className="text-base font-serif text-on-surface-variant text-center leading-6 mb-8">
        Try adjusting your search or filters to rediscover another moment.
      </Text>

      <Pressable
        onPress={onClearFilters}
        className="bg-primary px-8 py-4 rounded-full"
      >
        <Text className="text-base font-semibold font-sans text-on-primary">
          Clear all filters
        </Text>
      </Pressable>
    </View>
  );
}
