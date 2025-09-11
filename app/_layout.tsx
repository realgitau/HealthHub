import React, { useEffect, useState } from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import * as SecureStore from 'expo-secure-store';

import { RootStackParamList, UserType } from '../src/types';
import AuthNavigator from '../src/navigation/AuthNavigator';
import AppNavigator from '../src/navigation/AppNavigator';
import { Colors } from '../src/constants/theme';

const Stack = createStackNavigator<RootStackParamList>();

interface AuthState {
  isAuthenticated: boolean;
  userType: UserType | null;
  isLoading: boolean;
}

export default function RootLayout() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    userType: null,
    isLoading: true,
  });

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const token = await SecureStore.getItemAsync('auth_token');
      const userType = await SecureStore.getItemAsync('user_type') as UserType;
      
      if (token && userType) {
        setAuthState({
          isAuthenticated: true,
          userType,
          isLoading: false,
        });
      } else {
        setAuthState({
          isAuthenticated: false,
          userType: null,
          isLoading: false,
        });
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
      setAuthState({
        isAuthenticated: false,
        userType: null,
        isLoading: false,
      });
    }
  };

  const handleLogin = async (userType: UserType, token: string) => {
    try {
      await SecureStore.setItemAsync('auth_token', token);
      await SecureStore.setItemAsync('user_type', userType);
      
      setAuthState({
        isAuthenticated: true,
        userType,
        isLoading: false,
      });
    } catch (error) {
      console.error('Error saving auth state:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await SecureStore.deleteItemAsync('auth_token');
      await SecureStore.deleteItemAsync('user_type');
      
      setAuthState({
        isAuthenticated: false,
        userType: null,
        isLoading: false,
      });
    } catch (error) {
      console.error('Error clearing auth state:', error);
    }
  };

  if (authState.isLoading) {
    // TODO: Implement a proper loading screen
    return null;
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" backgroundColor={Colors.primaryLight} />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {authState.isAuthenticated ? (
          <Stack.Screen name="App">
            {(props) => (
              <AppNavigator 
                {...props} 
                userType={authState.userType!}
                onLogout={handleLogout}
              />
            )}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Auth">
            {(props) => (
              <AuthNavigator {...props} onLogin={handleLogin} />
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
