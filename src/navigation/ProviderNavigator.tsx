import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { ProviderStackParamList, ProviderTabsParamList } from '../types';
import { Colors, Typography } from '../constants/theme';

// Provider Tab Screens
import ProviderDashboardScreen from '../screens/provider/ProviderDashboardScreen';
import ProviderProfileScreen from '../screens/provider/ProviderProfileScreen';
import ProviderAppointmentsScreen from '../screens/provider/ProviderAppointmentsScreen';
import PatientsScreen from '../screens/provider/PatientsScreen';
import AnalyticsScreen from '../screens/provider/AnalyticsScreen';
import MessagesScreen from '../screens/provider/MessagesScreen';
import ChatScreen from '../screens/provider/ChatScreen';
import {
  AppointmentDetailScreen,
  PatientDetailScreen,
} from '../screens/provider/PlaceholderScreens';
import SettingsScreen from '../screens/common/SettingsScreen';
import DomainRegistrationScreen from '../screens/provider/DomainRegistrationScreen';

const Stack = createStackNavigator<ProviderStackParamList>();
const Tab = createBottomTabNavigator<ProviderTabsParamList>();

interface ProviderNavigatorProps {
  onLogout: () => void;
}

function ProviderTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Dashboard') {
            iconName = focused ? 'grid' : 'grid-outline';
          } else if (route.name === 'Appointments') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Patients') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Analytics') {
            iconName = focused ? 'analytics' : 'analytics-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.accent,
        tabBarInactiveTintColor: Colors.gray[500],
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.gray[200],
          paddingBottom: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: Typography.fontSize.xs,
          fontWeight: '500',
        },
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
      })}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={ProviderDashboardScreen}
        options={{
          title: 'Dashboard',
          headerTitle: 'Practice Overview',
        }}
      />
      <Tab.Screen 
        name="Appointments" 
        component={ProviderAppointmentsScreen}
        options={{
          title: 'Schedule',
          headerTitle: 'Appointments',
        }}
      />
      <Tab.Screen 
        name="Patients" 
        component={PatientsScreen}
        options={{
          title: 'Patients',
          headerTitle: 'Patient Management',
          headerShown: false, // Custom header is in the screen
        }}
      />
      <Tab.Screen 
        name="Analytics" 
        component={AnalyticsScreen}
        options={{
          title: 'Analytics',
          headerTitle: 'Practice Analytics',
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProviderProfileScreen}
        options={{
          title: 'Profile',
          headerTitle: 'Practice Profile',
        }}
      />
    </Tab.Navigator>
  );
}

export default function ProviderNavigator({ onLogout }: ProviderNavigatorProps) {
  return (
    <Stack.Navigator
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
        name="ProviderTabs"
        component={ProviderTabs}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Messages"
        component={MessagesScreen}
        options={{
          title: 'Patient Messages',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="Chat"
        component={ChatScreen}
        options={({ route }) => ({
          title: route.params.patientName,
          headerShown: true,
        })}
      />
      <Stack.Screen
        name="AppointmentDetail"
        component={AppointmentDetailScreen}
        options={{
          title: 'Appointment Details',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="PatientDetail"
        component={PatientDetailScreen}
        options={{
          title: 'Patient Details',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="DomainRegistration"
        component={DomainRegistrationScreen}
        options={{
          title: '.ke Domain Registration',
          headerShown: true,
          presentation: 'modal',
        }}
      />
      <Stack.Screen
        name="Settings"
        options={{
          title: 'Settings',
          headerShown: true,
        }}
      >
        {(props) => <SettingsScreen {...props} onLogout={onLogout} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}