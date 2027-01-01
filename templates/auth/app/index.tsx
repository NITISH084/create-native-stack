import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { useAuth } from "../providers/auth-provider";
import { useRevenueCat } from "../providers/revenuecat-provider";

export default function Home() {
  const { session, signOut } = useAuth();
  const [message, setMessage] = useState("");
  const {
    pro,
    isReady,
    isLoading,
    error,
    openPaywall,
    restore,
  } = useRevenueCat();

  const firstName =
    session?.user.user_metadata.first_name;

  async function handleSignOut() {
    try {
      await signOut();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Failed to sign out."
      );
    }
  }

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white">
      <Text className="text-3xl font-bold">
        Welcome, {firstName || "User"}!
      </Text>

      <Text className="text-gray-500">
        {session?.user.email}
      </Text>

      <Text className="text-lg font-semibold">
        {isLoading
          ? "Loading subscription..."
          : !isReady
            ? "Subscription unavailable"
            : pro
              ? "Pro Plan"
              : "Free Plan"}
      </Text>

      {isReady && !pro && (
        <Pressable
          disabled={isLoading}
          onPress={openPaywall}
          className="rounded-xl bg-blue-600 px-8 py-3"
        >
          <Text className="font-semibold text-white">
            Upgrade to Pro
          </Text>
        </Pressable>
      )}

      {isReady && (
        <Pressable
          disabled={isLoading}
          onPress={restore}
        >
          <Text className="text-gray-500">
            Restore Purchases
          </Text>
        </Pressable>
      )}

      {error !== "" && (
        <Text className="text-red-500">{error}</Text>
      )}

      <Pressable
        onPress={handleSignOut}
        className="rounded-xl bg-black px-8 py-3"
      >
        <Text className="text-white">Sign out</Text>
      </Pressable>

      {message !== "" && (
        <Text className="text-red-500">
          {message}
        </Text>
      )}
    </View>
  );
}