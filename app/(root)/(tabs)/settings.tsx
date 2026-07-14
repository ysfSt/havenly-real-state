import React from "react";
import {Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";

export default function Settings() {
  return (
    <SafeAreaView className="bg-white p-4 flex-1">
      <View>
        <Text className="text-2xl">Settings page</Text>
      </View>
    </SafeAreaView>
  );
}
