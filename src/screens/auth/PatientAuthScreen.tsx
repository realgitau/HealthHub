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

type PatientAuthScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  'PatientAuth'
>;

interface Props {
  navigation: PatientAuthScreenNavigationProp;
}

const PatientAuthScreen: React.FC<Props> = ({ navigation }) => {
  const { signIn, signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (isSignUp) {
      if (!fullName) {
        Alert.alert('Error', 'Please enter your full name');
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
          role: 'patient'
        });
        
        if (error) {
          Alert.alert('Sign Up Failed', handleSupabaseError(error));
        } else {
          Alert.alert(
            'Success',
            'Account created successfully! Please check your email to verify your account.',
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
            <Ionicons name="heart" size={48} color={Colors.accent} />
            <Text style={styles.title}>Access Healthcare Across Kenya</Text>
            <Text style={styles.subtitle}>
              Login to find verified providers and manage your healthcare
            </Text>
          </View>


          {/* Login/Register Form */}
          <Card style={styles.formCard}>
            <Text style={styles.formTitle}>
              {isSignUp ? 'Create Account' : 'Sign In'}
            </Text>
            
            {isSignUp && (
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Enter your full name"
                  autoCapitalize="words"
                />
              </View>
            )}
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.textInput}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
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
              title={loading ? (isSignUp ? "Creating Account..." : "Signing In...") : (isSignUp ? "Create Account" : "Sign In")}
              onPress={handleSubmit}
              variant="primary"
              fullWidth
              size="large"
              loading={loading}
              style={styles.submitButton}
            />
            
            <Button
              title={isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
              onPress={() => {
                setIsSignUp(!isSignUp);
                setEmail('');
                setPassword('');
                setFullName('');
                setConfirmPassword('');
              }}
              variant="ghost"
              size="small"
              style={styles.toggleButton}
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
