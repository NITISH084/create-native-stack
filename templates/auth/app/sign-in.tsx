import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../providers/auth-provider";

type AuthMode = "signin" | "signup";

const input =
  "rounded-xl border border-gray-300 px-4 py-3 text-base";

export default function SignIn() {
  const { signIn, signUp } = useAuth();

  const [mode, setMode] = useState<AuthMode>("signin");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const isSignUp = mode === "signup";

  const disabled =
    loading ||
    !email.trim() ||
    !password ||
    (isSignUp && (!firstName.trim() || !lastName.trim()));

  async function handleSubmit() {
    setLoading(true);
    setMessage("");

    try {
      if (isSignUp) {
        const data = await signUp({
          email,
          password,
          firstName,
          lastName,
        });

        if (!data.session) {
          setMessage(
            "Check your email to confirm your account. Once confirmed, click the sign in button."
          );
        }
      } else {
        await signIn({ email, password });
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
      <View className="flex-1 justify-center gap-4 px-6">
        <Text className="text-3xl font-bold text-black">
          {isSignUp ? "Create account" : "Welcome back"}
        </Text>

        {isSignUp && (
          <View className="flex-row gap-3">
            <TextInput
              className={`${input} flex-1`}
              placeholder="First name"
              value={firstName}
              onChangeText={setFirstName}
            />

            <TextInput
              className={`${input} flex-1`}
              placeholder="Last name"
              value={lastName}
              onChangeText={setLastName}
            />
          </View>
        )}

        <TextInput
          className={input}
          placeholder="Email address"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          className={input}
          placeholder="Password"
          autoCapitalize="none"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable
          disabled={disabled}
          onPress={handleSubmit}
          className={`items-center rounded-xl bg-black p-4 ${
            disabled ? "opacity-50" : ""
          }`}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="font-semibold text-white">
              {isSignUp ? "Sign up" : "Sign in"}
            </Text>
          )}
        </Pressable>

        {message !== "" && (
          <Text className="text-center text-gray-600">
            {message}
          </Text>
        )}

        <Pressable
          disabled={loading}
          onPress={() => {
            setMode(isSignUp ? "signin" : "signup");
            setMessage("");
          }}
        >
          <Text className="text-center font-medium">
            {isSignUp
              ? "Already have an account? Sign in"
              : "Don't have an account? Sign up"}
          </Text>
        </Pressable>
      </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}