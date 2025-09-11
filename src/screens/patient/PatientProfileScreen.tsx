import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { PatientTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useProfile } from '../../hooks/useSupabaseData';


// Define prop types
type PatientProfileScreenNavigationProp = StackNavigationProp<
  PatientTabsParamList,
  'Profile'
>;

interface Props {
  navigation: PatientProfileScreenNavigationProp;
}

// Reusable components for this screen
interface ProfileHeaderProps {
  profile: any;
  loading: boolean;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile, loading }) => {
  if (loading) {
    return (
      <View style={styles.header}>
        <ActivityIndicator size="large" color={Colors.accent} />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.header}>
      <View style={styles.avatar}>
        <Ionicons name="person-outline" size={48} color={Colors.accent} />
      </View>
      <Text style={styles.patientName}>
        {profile?.full_name || 'User'}
      </Text>
      <Text style={styles.patientEmail}>
        {profile?.email || 'No email provided'}
      </Text>
      <View style={styles.memberBadge}>
          <Text style={styles.memberText}>
              Member Since: {profile?.created_at ? new Date(profile.created_at).toLocaleDateString('en-KE', { year: 'numeric', month: 'long' }) : 'Recently'}
          </Text>
      </View>
    </View>
  );
};

const ActionRow: React.FC<{ icon: keyof typeof Ionicons.glyphMap; title: string; subtitle?: string; onPress: () => void }> = ({ icon, title, subtitle, onPress }) => (
  <TouchableOpacity style={styles.actionRow} onPress={onPress}>
    <View style={styles.actionIconContainer}>
      <Ionicons name={icon} size={20} color={Colors.accent} />
    </View>
    <View style={styles.actionTextContainer}>
        <Text style={styles.actionTitle}>{title}</Text>
        {subtitle && <Text style={styles.actionSubtitle}>{subtitle}</Text>}
    </View>
    <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
  </TouchableOpacity>
);

const PatientProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { profile: authProfile, signOut } = useAuth();
  const { data: profileData, loading, error } = useProfile();
  
  const handleNavigation = (screen: keyof PatientTabsParamList) => {
    navigation.navigate(screen);
  };

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            const { error } = await signOut();
            if (error) {
              Alert.alert('Error', 'Failed to sign out');
            }
          },
        },
      ]
    );
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ProfileHeader profile={profileData} loading={loading} />
        
        {/* Quick Access Medical ID */}
        <Card style={styles.medicalIdCard} pressable onPress={() => Alert.alert('Medical ID', 'Show scannable QR code for medical ID')}>
            <View style={styles.medicalIdContent}>
                <Ionicons name="qr-code-outline" size={32} color={Colors.accent} />
                <View style={styles.medicalIdText}>
                    <Text style={styles.medicalIdTitle}>Your Medical ID</Text>
                    <Text style={styles.medicalIdSubtitle}>Show for emergencies</Text>
                </View>
            </View>
        </Card>
        
        {/* Profile Management Card */}
        <Card style={styles.actionsCard}>
          <ActionRow 
            icon="person-outline" 
            title="Personal Information" 
            subtitle="Update your name, DOB, and contact details"
            onPress={() => Alert.alert('Navigate', 'Navigate to Edit Profile Screen')} 
          />
          <ActionRow 
            icon="heart-outline" 
            title="Medical Details" 
            subtitle={`Allergies: ${profileData?.allergies?.length || 0}, Conditions: ${profileData?.medical_conditions?.length || 0}`}
            onPress={() => Alert.alert('Navigate', 'Navigate to Medical Details Screen')} 
          />
          <ActionRow 
            icon="call-outline" 
            title="Emergency Contacts"
            subtitle={profileData?.emergency_contact_name ? `Primary: ${profileData.emergency_contact_name}` : 'Not configured'}
            onPress={() => Alert.alert('Navigate', 'Navigate to Emergency Contacts Screen')} 
          />
           <ActionRow 
            icon="shield-checkmark-outline" 
            title="Insurance Details"
            subtitle={profileData?.insurance_provider ? `${profileData.insurance_provider}` : 'Not configured'}
            onPress={() => Alert.alert('Navigate', 'Navigate to Insurance Details Screen')} 
          />
        </Card>
        
        {/* App Settings Card */}
        <Card style={styles.actionsCard}>
          <ActionRow 
            icon="settings-outline" 
            title="Settings" 
            subtitle="Manage notifications and app preferences"
            onPress={() => navigation.navigate('Settings')} 
          />
          <ActionRow 
            icon="help-buoy-outline" 
            title="Help & Support" 
            subtitle="Contact us for assistance"
            onPress={() => Alert.alert('Navigate', 'Navigate to Help & Support Screen')} 
          />
        </Card>
        
        {/* Action Buttons */}
        <View style={styles.footerContainer}>
            {authProfile?.role === 'provider' && (
              <Button 
                  title="Switch to Provider View"
                  onPress={() => Alert.alert('Switch Role', 'This would handle role switching')}
                  variant="outline"
                  fullWidth
                  style={{ marginBottom: Spacing.md }}
              />
            )}
            <Button 
                title="Sign Out"
                onPress={handleSignOut}
                variant="outline"
                fullWidth
                leftIcon={<Ionicons name="log-out-outline" size={16} color={Colors.error} />}
                style={{ borderColor: Colors.error }}
            />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Layout.screen.paddingHorizontal,
    paddingBottom: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingTop: Spacing.md,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.accent + '50',
  },
  patientName: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
  },
  patientEmail: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  memberBadge: {
    backgroundColor: Colors.primaryDark + '10',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 12,
    marginTop: Spacing.md,
  },
  memberText: {
    ...Typography.styles.caption,
    color: Colors.primaryDark,
    fontWeight: '500',
  },
  medicalIdCard: {
    backgroundColor: Colors.accent,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
  },
  medicalIdContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  medicalIdText: {
    marginLeft: Spacing.md,
  },
  medicalIdTitle: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.text.inverse,
  },
  medicalIdSubtitle: {
    ...Typography.styles.caption,
    color: Colors.text.inverse,
    opacity: 0.8,
  },
  actionsCard: {
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  actionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.accent + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    ...Typography.styles.body1,
    color: Colors.primaryDark,
    fontWeight: '500',
  },
  actionSubtitle: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  footerContainer: {
    marginTop: Spacing.md,
  },
  loadingText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
  },
});

export default PatientProfileScreen;