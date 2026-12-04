import { properties } from "@/lib/properties";
import { formatPrice } from "@/lib/utils";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PropertyDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const property = properties.find((item) => item.id === id);

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(root)/(tabs)");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="border-b border-gray-100 px-5">
        <Pressable
          accessibilityRole="button"
          onPress={goBack}
          className="min-h-12 flex-row items-center gap-2 self-start"
        >
          <Ionicons name="arrow-back" size={22} color="#1F2937" />
          <Text className="font-semibold text-gray-800">Back</Text>
        </Pressable>
      </View>
      {property ? (
        <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
          {property.images[0] && (
            <Image
              source={{ uri: property.images[0] }}
              className="h-56 w-full rounded-2xl"
            />
          )}
          <Text className="text-2xl font-bold">{property.title}</Text>
          <Text className="text-lg font-semibold">{formatPrice(property.price)}</Text>
          <Text>{property.address}, {property.city}</Text>
          <Text>{property.bedrooms} bd · {property.bathrooms} ba · {property.area_sqft} ft²</Text>
          <Text>{property.description}</Text>
        </ScrollView>
      ) : (
        <Text className="p-5">Property not found.</Text>
      )}
    </SafeAreaView>
  );
}
