
import { supabase } from './client';
import { AuthCredentials } from '../../types';

export const handleSignUp = async ({ email, password }: AuthCredentials) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  return { data, error };
};

export const handleSignIn = async ({ email, password }: AuthCredentials) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const handleSignOut = async () => {
  await supabase.auth.signOut();
  window.location.hash = '#/'; // Redirect to home on sign out
};
