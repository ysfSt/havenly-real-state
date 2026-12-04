import { properties } from "@/lib/properties";
import { formatPrice } from "@/lib/utils";
import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PropertyDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const property = properties.find((item) => item.id === id);

  return (
    <SafeAreaView className="flex-1 bg-white">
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
