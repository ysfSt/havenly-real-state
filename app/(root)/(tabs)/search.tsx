import FilterModal from "@/components/FilterModal";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/properties";
import { useFilterStore } from "@/store/filterStore";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Search() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { openFilters } = useLocalSearchParams<{ openFilters?: string }>();
  const { type, bedrooms, minPrice, maxPrice } = useFilterStore();
  const term = query.trim().toLowerCase();
  const results = properties.filter((property) =>
    [property.title, property.city, property.address].some((field) =>
      field.toLowerCase().includes(term),
    ) &&
    (type === null || property.type === type) &&
    (bedrooms === null || (bedrooms === 4 ? property.bedrooms >= 4 : property.bedrooms === bedrooms)) &&
    (minPrice === null || property.price >= minPrice) &&
    (maxPrice === null || property.price <= maxPrice),
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50 p-4">
      <View className="mb-4 flex-row items-center gap-3">
        <TextInput
          accessibilityLabel="Search properties"
          className="flex-1 rounded-xl bg-white p-3 text-gray-900"
          placeholder="Search properties, cities..."
          value={query}
          onChangeText={setQuery}
        />
        <Pressable
          className="rounded-xl bg-blue-600 p-3"
          onPress={() => router.setParams({ openFilters: "true" })}
        >
          <Text className="font-semibold text-white">Filters</Text>
        </Pressable>
      </View>
      <FlatList
        data={results}
        keyExtractor={(property) => property.id}
        renderItem={({ item }) => <PropertyCard property={item} />}
        ListEmptyComponent={<Text className="p-4 text-gray-500">No properties found</Text>}
      />
      <FilterModal
        visible={openFilters === "true"}
        onClose={() => router.setParams({ openFilters: "false" })}
      />
    </SafeAreaView>
  );
}
