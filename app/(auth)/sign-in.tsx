import {useSignIn} from "@clerk/expo";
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

export default function SignIn() {
  const {signIn, errors, fetchStatus} = useSignIn();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const isLoading = fetchStatus === "fetching";

  const onSignInPress = async () => {
    // if (!firstName || !lastName || !email || !password) {
    //   return;
    // }
    const {error} = await signIn.password({
      emailAddress: email,
      password,
    });
    if (error) {
      alert(error.message);
    }
    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: ({session, decorateUrl}) => {
          if (session?.currentTask) {
            console.log(session?.currentTask);
            return;
          }
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    } else if (signIn.status === "needs_client_trust") {
      const emailCodeFactor = signIn.supportedSecondFactors.find(
        (factor) => factor.strategy === "email_code",
      );
      if (emailCodeFactor) {
        await signIn.mfa.sendEmailCode();
      }
    } else {
      console.error("Sign-in attempt failed", signIn.status);
    }
  };

  const onVerifyPress = async () => {
    await signIn.mfa.verifyEmailCode({
      code,
    });

    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: ({decorateUrl}) => {
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    }
  };

  if (signIn.status === "needs_client_trust") {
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
            onPress={() => signIn.mfa.sendEmailCode()}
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
          Welcome back!
        </Text>
        <Text className="text-gray-500 mb-8">Sign in to your account</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
          placeholder="Email"
          placeholderTextColor="#9CA3AF"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        {errors.fields.identifier && (
          <Text className="text-red-500 mb-4">
            {errors.fields.identifier.message}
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
          onPress={onSignInPress}
          disabled={isLoading}
          className="w-full bg-blue-600 rounded-xl items-center py-4 mb-4"
        >
          {isLoading ? (
            <ActivityIndicator />
          ) : (
            <Text className="text-white font-bold">Sign in</Text>
          )}
        </TouchableOpacity>
        <View className="flex-row justify-center items-center gap-1">
          <Text className="text-gray-500 text-center">
            Don&apos;t have an account?
          </Text>
          <Link href="/sign-up">
            <Text className="text-blue-500 text-center">Sign up</Text>
          </Link>
        </View>
        <View nativeID="clerk-captcha" />
      </View>
    </ScrollView>
  );
}
