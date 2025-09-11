import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { AuthStackParamList, UserType, LoginForm } from '../../types';
import { Colors, Typography, Spacing, Layout, Components } from '../../constants/theme';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

type PatientAuthScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  'PatientAuth'
>;

interface Props {
  navigation: PatientAuthScreenNavigationProp;
  onLogin: (userType: UserType, token: string) => void;
}

const PatientAuthScreen: React.FC<Props> = ({ navigation, onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Mock successful login
      onLogin('patient', 'mock_patient_token');
      setLoading(false);
    }, 2000);
  };

  const handleGoogleLogin = () => {
    Alert.alert('Google Login', 'Google login would be implemented here');
  };

  const handleFacebookLogin = () => {
    Alert.alert('Facebook Login', 'Facebook login would be implemented here');
  };

  const handlePhoneLogin = () => {
    Alert.alert('Phone Login', 'OTP-based phone login would be implemented here');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Ionicons name="heart" size={48} color={Colors.accent} />
            <Text style={styles.title}>Access Healthcare Across Kenya</Text>
            <Text style={styles.subtitle}>
              Login to find verified providers and manage your healthcare
            </Text>
          </View>

          {/* Social Login Options */}
          <Card style={styles.socialCard}>
            <Text style={styles.socialTitle}>Quick Login</Text>
            
            <Button
              title="Continue with Google"
              onPress={handleGoogleLogin}
              variant="outline"
              fullWidth
              style={styles.socialButton}
              leftIcon={<Ionicons name="logo-google" size={20} color={Colors.error} />}
            />
            
            <Button
              title="Continue with Facebook"
              onPress={handleFacebookLogin}
              variant="outline"
              fullWidth
              style={styles.socialButton}
              leftIcon={<Ionicons name="logo-facebook" size={20} color={Colors.info} />}
            />
            
            <Button
              title="Continue with Phone"
              onPress={handlePhoneLogin}
              variant="outline"
              fullWidth
              style={styles.socialButton}
              leftIcon={<Ionicons name="call" size={20} color={Colors.success} />}
            />
          </Card>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Demo Login */}
          <Card style={styles.demoCard}>
            <Text style={styles.demoTitle}>Demo Login</Text>
            <Text style={styles.demoSubtitle}>
              Click below to experience the patient dashboard
            </Text>
            
            <Button
              title={loading ? "Logging in..." : "Try Demo Login"}
              onPress={handleLogin}
              variant="primary"
              fullWidth
              size="large"
              loading={loading}
              style={styles.demoButton}
            />
          </Card>

          {/* Trust Elements */}
          <View style={styles.trustSection}>
            <View style={styles.trustItem}>
              <Ionicons name="people" size={20} color={Colors.accent} />
              <Text style={styles.trustText}>50,000+ patients trust HealthHub</Text>
            </View>
            <View style={styles.trustItem}>
              <Ionicons name="shield-checkmark" size={20} color={Colors.success} />
              <Text style={styles.trustText}>Secure & Private</Text>
            </View>
          </View>

          {/* Footer Actions */}
          <View style={styles.footer}>
            <Button
              title="Create New Account"
              onPress={() => navigation.navigate('PatientRegistration')}
              variant="ghost"
            />
            <Button
              title="Forgot Password?"
              onPress={() => navigation.navigate('ForgotPassword', { userType: 'patient' })}
              variant="ghost"
              size="small"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Layout.screen.paddingHorizontal,
    paddingVertical: Spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
    textAlign: 'center',
    marginVertical: Spacing.md,
  },
  subtitle: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  socialCard: {
    marginBottom: Spacing.lg,
  },
  socialTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  socialButton: {
    marginBottom: Spacing.sm,
    justifyContent: 'flex-start',
    paddingLeft: Spacing.lg,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.gray[300],
  },
  dividerText: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    marginHorizontal: Spacing.md,
  },
  demoCard: {
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  demoTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.sm,
  },
  demoSubtitle: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  demoButton: {
    marginTop: Spacing.md,
  },
  trustSection: {
    marginBottom: Spacing.xl,
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  trustText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
  },
  footer: {
    alignItems: 'center',
  },
});

export default PatientAuthScreen;
