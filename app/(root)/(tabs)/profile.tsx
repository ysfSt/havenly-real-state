import {useAuth} from "@clerk/expo";
import {useRouter} from "expo-router";
import React from "react";
import {Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";

export default function Profile() {
  const router = useRouter();
  const {isLoaded, isSignedIn, signOut} = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/sign-in");
    } catch (error) {
      console.error({error});
      alert("Failed to sign out");
    }
  };

  return (
    <SafeAreaView className="bg-white p-4 flex-1">
      <View>
        <Text className="text-2xl">Profile page</Text>
        {isLoaded && (
          <TouchableOpacity
            onPress={isSignedIn ? handleSignOut : () => router.push("/sign-in")}
            className="bg-blue-500 p-2 rounded-md items-center justify-center py-4 mt-4"
          >
            <Text className="text-white">{isSignedIn ? "Sign out" : "Sign in"}</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
