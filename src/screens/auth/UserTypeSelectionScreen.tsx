import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { AuthStackParamList } from '../../types';
import { Colors, Typography, Spacing, Layout, Shadows } from '../../constants/theme';
import Button from '../../components/common/Button';

type UserTypeSelectionScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  'UserTypeSelection'
>;

interface Props {
  navigation: UserTypeSelectionScreenNavigationProp;
}

const { height } = Dimensions.get('window');

const UserTypeSelectionScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="medical-outline" size={48} color={Colors.accent} />
        <Text style={styles.appName}>HealthHub</Text>
        <Text style={styles.tagline}>Your Health, Connected.</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Get Started</Text>
        <Text style={styles.subtitle}>
          Please select your role to continue
        </Text>

        <View style={styles.buttonContainer}>
          <Button
            title="I'm a Patient"
            onPress={() => navigation.navigate('PatientAuth')}
            variant="primary"
            size="large"
            fullWidth
            leftIcon={<Ionicons name="person-outline" size={24} color={Colors.text.inverse} />}
            style={styles.button}
          />

          <Button
            title="I'm a Healthcare Provider"
            onPress={() => navigation.navigate('ProviderAuth')}
            variant="secondary"
            size="large"
            fullWidth
            leftIcon={<Ionicons name="git-network-outline" size={24} color={Colors.primaryDark} />}
            style={styles.button}
          />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          By continuing, you agree to our{' '}
          <Text style={styles.linkText} onPress={() => {}}>
            Terms of Service
          </Text>{' '}
          and{' '}
          <Text style={styles.linkText} onPress={() => {}}>
            Privacy Policy
          </Text>
          .
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingTop: Spacing['3xl'],
    paddingHorizontal: Layout.screen.paddingHorizontal,
  },
  appName: {
    ...Typography.styles.h1,
    color: Colors.primaryDark,
    marginTop: Spacing.md,
  },
  tagline: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Layout.screen.paddingHorizontal,
  },
  title: {
    ...Typography.styles.h2,
    textAlign: 'center',
    color: Colors.primaryDark,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.styles.body1,
    textAlign: 'center',
    color: Colors.text.secondary,
    marginBottom: Spacing.xl,
  },
  buttonContainer: {
    marginTop: Spacing.lg,
  },
  button: {
    marginBottom: Spacing.md,
  },
  footer: {
    paddingHorizontal: Layout.screen.paddingHorizontal,
    paddingBottom: Spacing.xl,
  },
  footerText: {
    ...Typography.styles.caption,
    textAlign: 'center',
    color: Colors.text.tertiary,
    lineHeight: 18,
  },
  linkText: {
    color: Colors.accent,
    textDecorationLine: 'underline',
  },
});

export default UserTypeSelectionScreen;