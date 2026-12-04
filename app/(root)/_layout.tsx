import {useAuth} from "@clerk/expo";
import {Redirect, Slot} from "expo-router";
import React from "react";
import {skipSignIn} from "../../lib/auth-config";

export default function RootRouteLayout() {
  const {isSignedIn, isLoaded} = useAuth();

  if (skipSignIn) return <Slot />;

  if (!isLoaded) return null;

  if (!isSignedIn) {
    return <Redirect href="/sign-in" />;
  }

  return <Slot />;
}
