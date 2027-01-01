import "../../nativewind.css";

import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";

import {
  AuthProvider,
  useAuth,
} from "../providers/auth-provider";
import { RevenueCatProvider } from "../../revenuecat/providers/revenuecat-provider";

function RootNavigator() {
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="index" />
      </Stack.Protected>

      <Stack.Protected guard={!session}>
        <Stack.Screen name="sign-in" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RevenueCatProvider>
        <RootNavigator />
      </RevenueCatProvider>
    </AuthProvider>
  );
}