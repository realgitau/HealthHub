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

import { PatientTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

// Mock Data for the patient profile
const mockPatient = {
  profile: {
    firstName: 'Sarah',
    lastName: 'Wanjiku',
    email: 'sarah.wanjiku@email.com',
    memberSince: '2023-05-15',
  },
  medicalInfo: {
    bloodType: 'O+',
    allergies: ['Peanuts'],
    conditions: ['Asthma'],
  },
  emergencyContact: {
    name: 'James Kamau',
    relationship: 'Spouse',
  },
};

// Define prop types
type PatientProfileScreenNavigationProp = StackNavigationProp<
  PatientTabsParamList,
  'Profile'
>;

interface Props {
  navigation: PatientProfileScreenNavigationProp;
}

// Reusable components for this screen
const ProfileHeader: React.FC = () => (
  <View style={styles.header}>
    <View style={styles.avatar}>
      <Ionicons name="person-outline" size={48} color={Colors.accent} />
    </View>
    <Text style={styles.patientName}>
      {mockPatient.profile.firstName} {mockPatient.profile.lastName}
    </Text>
    <Text style={styles.patientEmail}>
      {mockPatient.profile.email}
    </Text>
    <View style={styles.memberBadge}>
        <Text style={styles.memberText}>
            Member Since: {new Date(mockPatient.profile.memberSince).toLocaleDateString('en-KE', { year: 'numeric', month: 'long' })}
        </Text>
    </View>
  </View>
);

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
  
  const handleNavigation = (screen: keyof PatientTabsParamList) => {
    navigation.navigate(screen);
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ProfileHeader />
        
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
            subtitle={`Blood Type: ${mockPatient.medicalInfo.bloodType}, Allergies: ${mockPatient.medicalInfo.allergies.length}`}
            onPress={() => Alert.alert('Navigate', 'Navigate to Medical Details Screen')} 
          />
          <ActionRow 
            icon="call-outline" 
            title="Emergency Contacts"
            subtitle={`Primary: ${mockPatient.emergencyContact.name} (${mockPatient.emergencyContact.relationship})`}
            onPress={() => Alert.alert('Navigate', 'Navigate to Emergency Contacts Screen')} 
          />
           <ActionRow 
            icon="shield-checkmark-outline" 
            title="Insurance Details"
            subtitle="Not configured"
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
        
        {/* Logout Button */}
        <View style={styles.footerContainer}>
            <Button 
                title="Switch to Provider View"
                onPress={() => Alert.alert('Switch Role', 'This would handle role switching')}
                variant="outline"
                fullWidth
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
});

export default PatientProfileScreen;