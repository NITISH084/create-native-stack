import { supabase } from "../supabase";

type SignUpParams = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
};

type SignInParams = {
  email: string;
  password: string;
};

export async function signUp({
  email,
  password,
  firstName,
  lastName,
}: SignUpParams) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        first_name: firstName.trim(),
        last_name: lastName.trim(),
      },
    },
  });
  if (error) throw error;

  return data;
}

export async function signIn({
  email,
  password,
}: SignInParams) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) throw error;

  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;
}