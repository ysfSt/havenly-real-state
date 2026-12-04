import {useAuth} from "@clerk/expo";
import {Redirect} from "expo-router";
import {skipSignIn} from "../lib/auth-config";

export default function Index() {
  const {isSignedIn, isLoaded} = useAuth();

  if (!skipSignIn && !isLoaded) return null;

  if (skipSignIn || isSignedIn) {
    return <Redirect href="/(root)/(tabs)" />;
  }

  return <Redirect href="/sign-in" />;
}
