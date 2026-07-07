import { View, Text, Pressable, Image } from "react-native";

interface JournalCardProps {
  date: string;
  title: string;
  excerpt: string;
  tags: string[];
  image: string;
  onPress?: () => void;
}

export default function JournalCard({
  date,
  title,
  excerpt,
  tags,
  image,
  onPress,
}: JournalCardProps) {
  return (
    <Pressable
      className="bg-surface-container-low p-5 rounded-2xl"
      onPress={onPress}
    >
      <View className="flex-row gap-4">
        <View className="flex-1 gap-3">
          <Text className="text-xs font-semibold font-sans text-tertiary uppercase tracking-wider">
            {date}
          </Text>

          <Text className="text-xl font-semibold font-serif text-on-surface leading-7">
            {title}
          </Text>

          <Text
            className="text-base font-serif text-on-surface-variant leading-6"
            numberOfLines={2}
          >
            {excerpt}
          </Text>

          <View className="flex-row flex-wrap gap-2 pt-1">
            {tags.map((tag, index) => (
              <View
                key={index}
                className={`px-4 py-1 rounded-full ${
                  index === 0
                    ? "bg-secondary-container"
                    : "bg-primary-container/20"
                }`}
              >
                <Text
                  className={`text-sm font-medium font-sans ${
                    index === 0
                      ? "text-on-secondary-container"
                      : "text-primary"
                  }`}
                >
                  {tag}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="w-24 h-24 shrink-0">
          <Image
            source={{ uri: image }}
            className="w-full h-full rounded-2xl"
            resizeMode="cover"
          />
        </View>
      </View>
    </Pressable>
  );
}
