import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import Button from '../../components/common/Button';

const createPlaceholderScreen = (title: string, description: string) => {
  const PlaceholderComponent = ({ navigation }: any) => (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <Button
          title="Go Back"
          onPress={() => navigation.goBack()}
          variant="primary"
        />
      </View>
    </SafeAreaView>
  );
  
  PlaceholderComponent.displayName = `PlaceholderScreen_${title.replace(/\s+/g, '')}`;
  return PlaceholderComponent;
};

export const ForgotPasswordScreen = createPlaceholderScreen(
  'Password Reset',
  'Password recovery functionality would be implemented here'
);

export const PatientRegistrationScreen = createPlaceholderScreen(
  'Patient Registration',
  'Patient account creation form would be implemented here'
);

export const ProviderRegistrationScreen = createPlaceholderScreen(
  'Provider Registration',
  'Healthcare provider registration and verification process would be implemented here'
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
  },
});
