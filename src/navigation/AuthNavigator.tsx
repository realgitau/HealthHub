import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import { AuthStackParamList, UserType } from '../types';
import UserTypeSelectionScreen from '../screens/auth/UserTypeSelectionScreen';
import PatientAuthScreen from '../screens/auth/PatientAuthScreen';
import ProviderAuthScreen from '../screens/auth/ProviderAuthScreen';
import {
  ForgotPasswordScreen,
  PatientRegistrationScreen,
  ProviderRegistrationScreen,
} from '../screens/auth/PlaceholderScreens';
import { Colors, Typography } from '../constants/theme';

const Stack = createStackNavigator<AuthStackParamList>();

interface AuthNavigatorProps {
  onLogin: (userType: UserType, token: string) => void;
}

export default function AuthNavigator({ onLogin }: AuthNavigatorProps) {
  return (
    <Stack.Navigator
      initialRouteName="UserTypeSelection"
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.primaryLight,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: Colors.primaryDark,
        headerTitleStyle: {
          ...Typography.styles.h3,
          fontWeight: '600',
        },
        headerBackTitleVisible: false,
        cardStyle: {
          backgroundColor: Colors.background,
        },
      }}
    >
      <Stack.Screen
        name="UserTypeSelection"
        component={UserTypeSelectionScreen}
        options={{
          headerShown: false,
        }}
      />
      
      <Stack.Screen
        name="PatientAuth"
        options={{
          title: 'Patient Login',
          headerShown: true,
        }}
      >
        {(props) => <PatientAuthScreen {...props} onLogin={onLogin} />}
      </Stack.Screen>

      <Stack.Screen
        name="ProviderAuth"
        options={{
          title: 'Provider Login',
          headerShown: true,
        }}
      >
        {(props) => <ProviderAuthScreen {...props} onLogin={onLogin} />}
      </Stack.Screen>

      <Stack.Screen
        name="PatientRegistration"
        component={PatientRegistrationScreen}
        options={{
          title: 'Create Account',
          headerShown: true,
        }}
      />

      <Stack.Screen
        name="ProviderRegistration"
        component={ProviderRegistrationScreen}
        options={{
          title: 'Register Practice',
          headerShown: true,
        }}
      />

      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{
          title: 'Reset Password',
          headerShown: true,
        }}
      />
    </Stack.Navigator>
  );
}
