import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import type { Database } from '../types/supabase';

// Supabase configuration from your API documentation
const supabaseUrl = 'https://hcdbzmzlcznosylneshw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhjZGJ6bXpsY3pub3N5bG5lc2h3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk3OTk1MDQsImV4cCI6MjA2NTM3NTUwNH0.rB1NnDyxiJrmZKDzZ6n6UJdXxdXV4ZLVP3R6Sxn6l9w';

// Custom session storage for React Native using Expo SecureStore
const ExpoSecureStoreAdapter = {
  getItem: (key: string) => {
    return SecureStore.getItemAsync(key);
  },
  setItem: (key: string, value: string) => {
    SecureStore.setItemAsync(key, value);
  },
  removeItem: (key: string) => {
    SecureStore.deleteItemAsync(key);
  },
};

// Create Supabase client
export const supabase = createClient<Database>(
  supabaseUrl,
  supabaseAnonKey,
  {
    auth: {
      storage: ExpoSecureStoreAdapter,
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
    global: {
      headers: {
        'X-Client-Info': 'healthhub-mobile@1.0.0',
      },
    },
  }
);

// Error handling utility
export const handleSupabaseError = (error: any): string => {
  if (error?.code === 'PGRST116') {
    // No rows returned
    return 'No data found';
  }
  
  if (error?.code === '23505') {
    // Unique constraint violation
    return 'Record already exists';
  }
  
  if (error?.code === 'RLS_POLICY_VIOLATION') {
    // Row level security violation
    return 'Access denied';
  }

  if (error?.code === 'invalid_credentials') {
    return 'Invalid email or password';
  }

  if (error?.code === 'email_not_confirmed') {
    return 'Please check your email and confirm your account';
  }

  if (error?.code === 'signup_disabled') {
    return 'Sign up is currently disabled';
  }
  
  return error?.message || 'An unknown error occurred';
};

// Auth helper functions
export const getCurrentUser = async () => {
  const { data: { session }, error } = await supabase.auth.getSession();
  return { session, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const signInWithPassword = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const signUpWithPassword = async (
  email: string, 
  password: string, 
  metadata?: { 
    full_name?: string; 
    role?: 'patient' | 'provider';
  }
) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata,
    },
  });
  return { data, error };
};
