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

import { ProviderTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout, Shadows } from '../../constants/theme';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useProviderProfile, useCreateProviderProfile } from '../../hooks/useSupabaseData';
import { useAuth } from '../../contexts/AuthContext';

// Types for provider data structure
interface ProviderData {
  id: string;
  user_id: string;
  license_number: string;
  specialization: string;
  years_of_experience: number | null;
  clinic_name: string | null;
  clinic_address: string | null;
  clinic_phone: string | null;
  clinic_website: string | null;
  consultation_fee: number | null;
  available_days: string[] | null;
  available_hours: string | null;
  bio: string | null;
  verification_documents: string[] | null;
  verified: boolean | null;
  accepting_patients: boolean | null;
  languages_spoken: string[] | null;
  profiles: {
    full_name: string | null;
    email: string | null;
    phone: string | null;
    city: string | null;
    country: string | null;
    address: string | null;
  } | null;
  reviews: any[];
  reviewStats: {
    averageRating: number;
    totalReviews: number;
  };
}

// Define prop types
type ProviderProfileScreenNavigationProp = StackNavigationProp<
  ProviderTabsParamList,
  'Profile'
>;

interface Props {
  navigation: ProviderProfileScreenNavigationProp;
}

// Reusable components for this screen
const ProfileHeader: React.FC<{ provider: ProviderData | null }> = ({ provider }) => {
  if (!provider || !provider.profiles) return null;
  
  // Extract first name and last name
  const nameParts = provider.profiles.full_name?.split(' ') || [];
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';
  
  // Use specialization from provider profile
  const specializations = provider.specialization?.split(',') || [];
  
  return (
    <View style={styles.header}>
      <View style={styles.avatar}>
        <Ionicons name="person" size={48} color={Colors.accent} />
      </View>
      <Text style={styles.providerName}>
        Dr. {firstName} {lastName}
      </Text>
      <Text style={styles.providerSpecialty}>
        {specializations.join(' • ')}
      </Text>
      <Text style={styles.practiceName}>
        {provider.clinic_name || 'Medical Practice'}
      </Text>
    </View>
  );
};

const StatItem: React.FC<{ icon: keyof typeof Ionicons.glyphMap; label: string; value: string | number }> = ({ icon, label, value }) => (
  <View style={styles.statItem}>
    <Ionicons name={icon} size={24} color={Colors.accent} />
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const ActionRow: React.FC<{ icon: keyof typeof Ionicons.glyphMap; title: string; onPress: () => void }> = ({ icon, title, onPress }) => (
  <TouchableOpacity style={styles.actionRow} onPress={onPress}>
    <View style={styles.actionIconContainer}>
      <Ionicons name={icon} size={20} color={Colors.accent} />
    </View>
    <Text style={styles.actionTitle}>{title}</Text>
    <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
  </TouchableOpacity>
);

const ProviderProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { profile } = useAuth();
  const { data: providerData, loading, error, refetch } = useProviderProfile();
  const { createProviderProfile, loading: creatingProfile } = useCreateProviderProfile();
  
  const handleNavigation = (screen: keyof ProviderTabsParamList) => {
    navigation.navigate(screen);
  };
  
  // Show loading state
  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.accent} />
          <Text style={styles.loadingText}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }
  
  // Show error state
  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color={Colors.error} />
          <Text style={styles.errorText}>Failed to load profile data</Text>
          <Text style={styles.errorDetail}>
            {typeof error === 'string' ? error : 'An unexpected error occurred'}
          </Text>
          <Button 
            title="Retry"
            onPress={() => refetch()} 
            variant="primary"
            style={{ marginTop: Spacing.md }}
          />
        </View>
      </SafeAreaView>
    );
  }
  
  // Handle profile creation
  const handleCreateProfile = async () => {
    if (!profile?.id) {
      Alert.alert('Error', 'No user profile found');
      return;
    }
    
    try {
      const newProfile = await createProviderProfile({
        user_id: profile.id,
        license_number: 'TMP-' + Date.now().toString(),
        specialization: 'General Practitioner',
        years_of_experience: 5,
        clinic_name: `${profile.full_name || 'Healthcare'} Clinic`,
        clinic_address: 'Nairobi, Kenya',
        consultation_fee: 2000,
        bio: 'Experienced healthcare provider dedicated to quality patient care',
      });
      
      if (newProfile) {
        setTimeout(() => {
          refetch(); // Refresh the data after a short delay
        }, 1000);
      } else {
        Alert.alert('Error', 'Failed to create provider profile. Please try again.');
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to create provider profile. Please try again.');
    }
  };
  
  // If provider profile doesn't exist yet
  if (!providerData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="person-add-outline" size={48} color={Colors.accent} />
          <Text style={styles.errorText}>Provider Profile Not Found</Text>
          <Text style={styles.errorDetail}>Let's create your provider profile to get started</Text>
          <Button 
            title={creatingProfile ? "Creating Profile..." : "Create Profile"}
            onPress={handleCreateProfile} 
            variant="primary"
            disabled={creatingProfile}
            style={{ marginTop: Spacing.md }}
          />
        </View>
      </SafeAreaView>
    );
  }
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ProfileHeader provider={providerData} />
        
        {/* Stats Card */}
        <Card style={styles.statsCard}>
          <StatItem 
            icon="medal-outline" 
            label="Experience" 
            value={`${providerData.years_of_experience || 0} Years`} 
          />
          <View style={styles.statDivider} />
          <StatItem 
            icon="star-outline" 
            label="Rating" 
            value={`${providerData.reviewStats.averageRating} / 5`} 
          />
          <View style={styles.statDivider} />
          <StatItem 
            icon="chatbox-ellipses-outline" 
            label="Reviews" 
            value={providerData.reviewStats.totalReviews} 
          />  
        </Card>
        
        {/* Account Management Card */}
        <Card style={styles.actionsCard}>
          <Text style={styles.cardTitle}>Account Management</Text>
          <ActionRow 
            icon="person-outline" 
            title="Edit Profile Information" 
            onPress={() => Alert.alert('Navigate', 'Navigate to Edit Profile Screen')} 
          />
          <ActionRow 
            icon="medical-outline" 
            title="Manage Services & Pricing" 
            onPress={() => Alert.alert('Navigate', 'Navigate to Manage Services Screen')} 
          />
          <ActionRow 
            icon="time-outline" 
            title="Update Availability" 
            onPress={() => Alert.alert('Navigate', 'Navigate to Availability Screen')} 
          />
        </Card>
        
        {/* Practice Management Card */}
        <Card style={styles.actionsCard}>
          <Text style={styles.cardTitle}>Practice Management</Text>
          <ActionRow 
            icon="analytics-outline" 
            title="View Practice Analytics" 
            onPress={() => handleNavigation('Analytics')} 
          />
          <ActionRow 
            icon="globe-outline" 
            title="Manage .ke Domain" 
            onPress={() => navigation.navigate('DomainRegistration')} 
          />
          <ActionRow 
            icon="settings-outline" 
            title="Settings" 
            onPress={() => navigation.navigate('Settings')} 
          />
        </Card>
        
        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <Button 
            title="Switch to Patient View"
            onPress={() => Alert.alert('Switch Role', 'This would handle role switching')}
            variant="outline"
            fullWidth
            style={{ marginBottom: Spacing.md }}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  loadingText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  errorText: {
    ...Typography.styles.h3,
    color: Colors.primaryDark,
    marginTop: Spacing.md,
  },
  errorDetail: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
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
  providerName: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
  },
  providerSpecialty: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  practiceName: {
    ...Typography.styles.body2,
    color: Colors.accent,
    fontWeight: '600',
    marginTop: Spacing.sm,
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginVertical: Spacing.xs,
  },
  statLabel: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  statDivider: {
    width: 1,
    height: '60%',
    backgroundColor: Colors.gray[200],
  },
  actionsCard: {
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  cardTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.sm,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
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
  actionTitle: {
    ...Typography.styles.body1,
    color: Colors.primaryDark,
    flex: 1,
  },
  logoutContainer: {
    marginTop: Spacing.md,
  },
});

export default ProviderProfileScreen;