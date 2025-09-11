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
  TextInput,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { AuthStackParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useAuth } from '../../contexts/AuthContext';
import { handleSupabaseError } from '../../lib/supabase';

type ProviderAuthScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  'ProviderAuth'
>;

interface Props {
  navigation: ProviderAuthScreenNavigationProp;
}

const ProviderAuthScreen: React.FC<Props> = ({ navigation }) => {
  const { signIn, signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [specialization, setSpecialization] = useState('');

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (isSignUp) {
      if (!fullName || !licenseNumber || !specialization) {
        Alert.alert('Error', 'Please fill in all required fields');
        return;
      }
      if (password !== confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        return;
      }
      if (password.length < 6) {
        Alert.alert('Error', 'Password must be at least 6 characters');
        return;
      }
    }

    setLoading(true);
    
    try {
      if (isSignUp) {
        const { error } = await signUp(email, password, {
          full_name: fullName,
          role: 'provider'
        });
        
        if (error) {
          Alert.alert('Sign Up Failed', handleSupabaseError(error));
        } else {
          Alert.alert(
            'Success',
            'Provider account created successfully! Please check your email to verify your account. You will need to complete your provider profile after verification.',
            [{ text: 'OK', onPress: () => setIsSignUp(false) }]
          );
        }
      } else {
        const { error } = await signIn(email, password);
        
        if (error) {
          Alert.alert('Login Failed', handleSupabaseError(error));
        }
        // Navigation will be handled automatically by AuthProvider
      }
    } catch {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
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

          {/* Login/Register Form */}
          <Card style={styles.formCard}>
            <Text style={styles.formTitle}>
              {isSignUp ? 'Register Practice' : 'Provider Sign In'}
            </Text>
            
            {isSignUp && (
              <>
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Full Name</Text>
                  <TextInput
                    style={styles.textInput}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Dr. John Doe"
                    autoCapitalize="words"
                  />
                </View>
                
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Medical License Number</Text>
                  <TextInput
                    style={styles.textInput}
                    value={licenseNumber}
                    onChangeText={setLicenseNumber}
                    placeholder="Enter your license number"
                    autoCapitalize="none"
                  />
                </View>
                
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Primary Specialization</Text>
                  <TextInput
                    style={styles.textInput}
                    value={specialization}
                    onChangeText={setSpecialization}
                    placeholder="e.g., General Practice, Cardiology"
                    autoCapitalize="words"
                  />
                </View>
              </>
            )}
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.textInput}
                value={email}
                onChangeText={setEmail}
                placeholder="doctor@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Password</Text>
              <TextInput
                style={styles.textInput}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry
              />
            </View>
            
            {isSignUp && (
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Confirm Password</Text>
                <TextInput
                  style={styles.textInput}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirm your password"
                  secureTextEntry
                />
              </View>
            )}
            
            <Button
              title={loading ? (isSignUp ? "Creating Account..." : "Signing In...") : (isSignUp ? "Register Practice" : "Sign In")}
              onPress={handleSubmit}
              variant="primary"
              fullWidth
              size="large"
              loading={loading}
              style={styles.submitButton}
            />
            
            <Button
              title={isSignUp ? "Already have an account? Sign In" : "Don't have an account? Register"}
              onPress={() => {
                setIsSignUp(!isSignUp);
                setEmail('');
                setPassword('');
                setFullName('');
                setConfirmPassword('');
                setLicenseNumber('');
                setSpecialization('');
              }}
              variant="ghost"
              size="small"
              style={styles.toggleButton}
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
  formCard: {
    marginBottom: Spacing.lg,
  },
  formTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: Spacing.md,
  },
  inputLabel: {
    ...Typography.styles.body2,
    color: Colors.primaryDark,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  textInput: {
    ...Typography.styles.body1,
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: 12,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    color: Colors.primaryDark,
  },
  submitButton: {
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  toggleButton: {
    marginTop: Spacing.sm,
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
