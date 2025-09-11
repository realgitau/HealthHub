import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { PatientStackParamList, PatientTabsParamList } from '../types';
import { Colors, Typography } from '../constants/theme';

// Patient Tab Screens
import PatientDashboardScreen from '../screens/patient/PatientDashboardScreen';
import PatientProfileScreen from '../screens/patient/PatientProfileScreen';
import AppointmentsScreen from '../screens/patient/AppointmentsScreen';
import SearchScreen from '../screens/patient/SearchScreen';
import EmergencyScreen from '../screens/patient/EmergencyScreen';
import BookAppointmentScreen from '../screens/patient/BookAppointmentScreen';
import {
  ProviderDetailScreen,
  AppointmentDetailScreen,
} from '../screens/patient/PlaceholderScreens';
import SettingsScreen from '../screens/common/SettingsScreen';

const Stack = createStackNavigator<PatientStackParamList>();
const Tab = createBottomTabNavigator<PatientTabsParamList>();

interface PatientNavigatorProps {
  onLogout: () => void;
}

function PatientTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Dashboard') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Appointments') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Emergency') {
            iconName = focused ? 'medical' : 'medical-outline';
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
        component={PatientDashboardScreen}
        options={{
          title: 'Home',
          headerTitle: 'HealthHub',
        }}
      />
      <Tab.Screen 
        name="Search" 
        component={SearchScreen}
        options={{
          title: 'Find Care',
          headerShown: false, // Custom header is in the screen
        }}
      />
      <Tab.Screen 
        name="Appointments" 
        component={AppointmentsScreen}
        options={{
          title: 'Appointments',
          headerTitle: 'My Appointments',
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={PatientProfileScreen}
        options={{
          title: 'Profile',
          headerTitle: 'My Profile',
        }}
      />
      <Tab.Screen 
        name="Emergency" 
        component={EmergencyScreen}
        options={{
          title: 'Emergency',
          headerTitle: 'Emergency Services',
          headerStyle: {
            backgroundColor: Colors.emergency + '10',
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTitleStyle: {
              color: Colors.emergency,
              fontWeight: 'bold',
          },
          tabBarStyle: {
            backgroundColor: Colors.surface,
            borderTopColor: Colors.gray[200],
            paddingBottom: 5,
            height: 60,
          },
          tabBarIcon: ({ focused, size }) => (
            <Ionicons 
              name={focused ? 'medical' : 'medical-outline'} 
              size={size} 
              color={Colors.emergency} 
            />
          ),
          tabBarActiveTintColor: Colors.emergency,
        }}
      />
    </Tab.Navigator>
  );
}

export default function PatientNavigator({ onLogout }: PatientNavigatorProps) {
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
        name="PatientTabs"
        component={PatientTabs}
        options={{
          headerShown: false,
        }}
      />
      
      <Stack.Screen
        name="ProviderDetail"
        component={ProviderDetailScreen}
        options={{
          title: 'Provider Details',
          headerShown: true,
        }}
      />

      <Stack.Screen
        name="BookAppointment"
        component={BookAppointmentScreen}
        options={{
          title: 'Book Appointment',
          headerShown: true,
          presentation: 'modal',
        }}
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