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

import { AuthStackParamList, UserType } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

type ProviderAuthScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  'ProviderAuth'
>;

interface Props {
  navigation: ProviderAuthScreenNavigationProp;
  onLogin: (userType: UserType, token: string) => void;
}

const ProviderAuthScreen: React.FC<Props> = ({ navigation, onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Mock successful login
      onLogin('provider', 'mock_provider_token');
      setLoading(false);
    }, 2000);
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
            <Ionicons name="medical" size={48} color={Colors.accent} />
            <Text style={styles.title}>Grow Your Healthcare Practice</Text>
            <Text style={styles.subtitle}>
              Join 500+ providers serving patients across Kenya
            </Text>
          </View>

          {/* Professional Elements */}
          <Card style={styles.professionalCard}>
            <View style={styles.badgeContainer}>
              <Ionicons name="shield-checkmark" size={24} color={Colors.success} />
              <Text style={styles.badgeText}>Verified Providers Only</Text>
            </View>
            <Text style={styles.requirement}>
              Medical license verification required for all healthcare providers
            </Text>
          </Card>

          {/* Demo Login */}
          <Card style={styles.demoCard}>
            <Text style={styles.demoTitle}>Demo Provider Login</Text>
            <Text style={styles.demoSubtitle}>
              Experience the provider dashboard and practice management tools
            </Text>
            
            <Button
              title={loading ? "Logging in..." : "Try Provider Demo"}
              onPress={handleLogin}
              variant="primary"
              fullWidth
              size="large"
              loading={loading}
              style={styles.demoButton}
            />
          </Card>

          {/* Professional Stats */}
          <View style={styles.statsSection}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>500+</Text>
              <Text style={styles.statLabel}>Verified Providers</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>10K+</Text>
              <Text style={styles.statLabel}>Appointments Monthly</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>4.9★</Text>
              <Text style={styles.statLabel}>Average Rating</Text>
            </View>
          </View>

          {/* Benefits */}
          <View style={styles.benefitsSection}>
            <Text style={styles.benefitsTitle}>Why Choose HealthHub?</Text>
            
            <View style={styles.benefitItem}>
              <Ionicons name="people" size={20} color={Colors.accent} />
              <Text style={styles.benefitText}>Connect with thousands of patients</Text>
            </View>
            
            <View style={styles.benefitItem}>
              <Ionicons name="globe" size={20} color={Colors.accent} />
              <Text style={styles.benefitText}>Get your .ke domain for professional presence</Text>
            </View>
            
            <View style={styles.benefitItem}>
              <Ionicons name="analytics" size={20} color={Colors.accent} />
              <Text style={styles.benefitText}>Advanced practice analytics and insights</Text>
            </View>
            
            <View style={styles.benefitItem}>
              <Ionicons name="card" size={20} color={Colors.accent} />
              <Text style={styles.benefitText}>Integrated payment processing</Text>
            </View>
          </View>

          {/* Footer Actions */}
          <View style={styles.footer}>
            <Button
              title="Register New Practice"
              onPress={() => navigation.navigate('ProviderRegistration')}
              variant="ghost"
            />
            <Button
              title="Forgot Password?"
              onPress={() => navigation.navigate('ForgotPassword', { userType: 'provider' })}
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
  professionalCard: {
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  badgeText: {
    ...Typography.styles.h4,
    color: Colors.success,
    marginLeft: Spacing.sm,
  },
  requirement: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    textAlign: 'center',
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
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.gray[200],
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    ...Typography.styles.h3,
    color: Colors.accent,
    fontWeight: 'bold',
  },
  statLabel: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  benefitsSection: {
    marginBottom: Spacing.xl,
  },
  benefitsTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  benefitText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  footer: {
    alignItems: 'center',
  },
});

export default ProviderAuthScreen;
