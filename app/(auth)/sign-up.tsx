import {useAuth, useSignUp} from "@clerk/expo";
import {Link, useRouter} from "expo-router";
import React, {useState} from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {OtpInput} from "react-native-otp-entry";

export default function SignUp() {
  const {signUp, errors, fetchStatus} = useSignUp();
  const {isSignedIn} = useAuth();
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const isLoading = fetchStatus === "fetching";
  if (signUp.status === "complete" || isSignedIn) {
    return null;
  }

  const onSignUpPress = async () => {
    // if (!firstName || !lastName || !email || !password) {
    //   return;
    // }
    const {error} = await signUp.password({
      emailAddress: email,
      password,
      firstName,
      lastName,
    });
    if (error) {
      alert(error.message);
    }
    if (!error) await signUp.verifications.sendEmailCode();
  };

  const onVerifyPress = async () => {
    await signUp.verifications.verifyEmailCode({
      code,
    });

    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: ({decorateUrl}) => {
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    }
  };

  if (
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ) {
    return (
      <View className="flex-1 justify-center px-6 py-12">
        <Image
          source={require("../../assets/images/logo.png")}
          className="w-32 h-16 mb-8"
          resizeMode="contain"
        />
        <Text className="text-3xl font-bold text-gray-800 mb-2">
          Verify your account
        </Text>
        <Text className="text-gray-500 mb-8">
          Enter the code sent to {email}
        </Text>
        <View className="mb-4">
          <OtpInput
            numberOfDigits={6}
            onTextChange={(text) => setCode(text)}
            autoFocus={false}
          />
        </View>
        {/* <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
          placeholder="Code"
          placeholderTextColor="#9CA3AF"
          value={code}
          onChangeText={setCode}
          keyboardType="number-pad"
        /> */}
        {errors.fields.code && (
          <Text className="text-red-500 mb-4">
            {errors.fields.code.message}
          </Text>
        )}
        <TouchableOpacity
          onPress={onVerifyPress}
          disabled={isLoading || code.length !== 6}
          className="w-full bg-blue-600 rounded-xl items-center py-4 mb-4"
        >
          {isLoading ? (
            <ActivityIndicator />
          ) : (
            <Text className="text-white font-bold">Verify</Text>
          )}
        </TouchableOpacity>
        <View className="flex-row justify-center items-center gap-1">
          <Text className="text-gray-500 text-center">
            Didn&apos;t receive the code?
          </Text>
          <Text
            className="text-blue-500 text-center"
            onPress={() => signUp.verifications.sendEmailCode()}
          >
            Resend code
          </Text>
        </View>
        <View nativeID="clerk-captcha" />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{flexGrow: 1}}
      className="bg-white"
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 justify-center px-6 py-12">
        <Image
          source={require("../../assets/images/logo.png")}
          className="w-32 h-16 mb-8"
          resizeMode="contain"
        />
        <Text className="text-3xl font-bold text-gray-800 mb-2">
          Create an account
        </Text>
        <Text className="text-gray-500 mb-8">Find your dream home today</Text>
        <View className="flex-row gap-3 mb-4">
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="First name"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
            value={firstName}
            onChangeText={setFirstName}
          />
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="Last name"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
            value={lastName}
            onChangeText={setLastName}
          />
        </View>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
          placeholder="Email"
          placeholderTextColor="#9CA3AF"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        {errors.fields.emailAddress && (
          <Text className="text-red-500 mb-4">
            {errors.fields.emailAddress.message}
          </Text>
        )}
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {errors.fields.password && (
          <Text className="text-red-500 mb-4">
            {errors.fields.password.message}
          </Text>
        )}
        <TouchableOpacity
          onPress={onSignUpPress}
          disabled={isLoading}
          className="w-full bg-blue-600 rounded-xl items-center py-4 mb-4"
        >
          {isLoading ? (
            <ActivityIndicator />
          ) : (
            <Text className="text-white font-bold">Sign up</Text>
          )}
        </TouchableOpacity>
        <View className="flex-row justify-center items-center gap-1">
          <Text className="text-gray-500 text-center">
            Already have an account?
          </Text>
          <Link href="/sign-in">
            <Text className="text-blue-500 text-center">Sign in</Text>
          </Link>
        </View>
        <View nativeID="clerk-captcha" />
      </View>
    </ScrollView>
  );
}
