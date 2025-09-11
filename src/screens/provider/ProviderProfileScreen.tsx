import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { ProviderTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout, Shadows } from '../../constants/theme';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

// Mock Data for the provider profile
const mockProvider = {
  profile: {
    firstName: 'John',
    lastName: 'Mbugua',
    title: 'Dr.',
    specialties: ['General Practitioner', 'Family Medicine'],
    avatar: null, // No avatar for now, will use icon
    yearsOfExperience: 12,
  },
  practiceInfo: {
    name: 'Mbugua Medical Clinic',
    address: {
      address: '123 Afya Road',
      city: 'Nairobi',
      county: 'Nairobi',
      country: 'Kenya',
    },
  },
  domainInfo: {
    domain: 'drmbuguaclinic.ke',
    status: 'active',
  },
  reviews: {
    averageRating: 4.8,
    totalReviews: 125,
  },
};

// Define prop types
type ProviderProfileScreenNavigationProp = StackNavigationProp<
  ProviderTabsParamList,
  'Profile'
>;

interface Props {
  navigation: ProviderProfileScreenNavigationProp;
}

// Reusable components for this screen
const ProfileHeader: React.FC = () => (
  <View style={styles.header}>
    <View style={styles.avatar}>
      <Ionicons name="person" size={48} color={Colors.accent} />
    </View>
    <Text style={styles.providerName}>
      {mockProvider.profile.title} {mockProvider.profile.firstName} {mockProvider.profile.lastName}
    </Text>
    <Text style={styles.providerSpecialty}>
      {mockProvider.profile.specialties.join(' • ')}
    </Text>
    <Text style={styles.practiceName}>
      {mockProvider.practiceInfo.name}
    </Text>
  </View>
);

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
  
  const handleNavigation = (screen: keyof ProviderTabsParamList) => {
    navigation.navigate(screen);
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ProfileHeader />
        
        {/* Stats Card */}
        <Card style={styles.statsCard}>
          <StatItem icon="medal-outline" label="Experience" value={`${mockProvider.profile.yearsOfExperience} Years`} />
          <View style={styles.statDivider} />
          <StatItem icon="star-outline" label="Rating" value={`${mockProvider.reviews.averageRating} / 5`} />
          <View style={styles.statDivider} />
          <StatItem icon="chatbox-ellipses-outline" label="Reviews" value={mockProvider.reviews.totalReviews} />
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