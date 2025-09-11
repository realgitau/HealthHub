import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const createPlaceholderScreen = (title: string, description: string) => {
  const PlaceholderComponent = ({ navigation }: any) => (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Ionicons name={icon} size={64} color={Colors.accent} style={styles.icon} />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <Text style={styles.comingSoon}>Coming Soon!</Text>
      </View>
    </SafeAreaView>
  );
  
  PlaceholderComponent.displayName = `ProviderPlaceholder_${title.replace(/\s+/g, '')}`;
  return PlaceholderComponent;
};

export const AppointmentDetailScreen = createPlaceholderScreen(
  'Appointment Details',
  'View and manage patient appointment information',
  'information-circle'
);

export const PatientDetailScreen = createPlaceholderScreen(
  'Patient Details',
  'View patient information, medical history, and communication',
  'person-circle'
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Layout.screen.paddingHorizontal,
  },
  icon: {
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  description: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    maxWidth: '80%',
    lineHeight: 24,
  },
  comingSoon: {
    ...Typography.styles.h4,
    color: Colors.accent,
    textAlign: 'center',
  },
});