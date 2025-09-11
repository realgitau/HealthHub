import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  ScrollView as HorizontalScrollView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { PatientTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout, Shadows } from '../../constants/theme';
import { Card, Button } from '../../components/common';

// --- Mock Data ---
const EMERGENCY_NUMBER = '999'; // Replace with a localized number if needed
const MOCK_LOCATION = '123 Afya Road, Westlands, Nairobi, Kenya';
const MOCK_EMERGENCY_CONTACTS = [
  { id: '1', name: 'James Kamau', relationship: 'Spouse', phone: '0712345678' },
  { id: '2', name: 'Mary Wanjiku', relationship: 'Mother', phone: '0723456789' },
];
const MOCK_NEARBY_FACILITIES = [
  { id: '1', name: 'Nairobi Hospital ER', distance: '2.1 km', travelTime: '8 min drive' },
  { id: '2', name: 'Aga Khan University Hospital ER', distance: '3.5 km', travelTime: '12 min drive' },
  { id: '3', name: 'MP Shah Hospital ER', distance: '4.2 km', travelTime: '15 min drive' },
];
const MOCK_SAFETY_TIPS = [
  { id: '1', title: 'Severe Bleeding', icon: 'bandage-outline', color: Colors.emergency },
  { id: '2', title: 'Choking', icon: 'body-outline', color: Colors.warning },
  { id: '3', title: 'Heart Attack', icon: 'heart-outline', color: Colors.accent },
  { id: '4', title: 'Burns', icon: 'flame-outline', color: Colors.error },
];
// --- End Mock Data ---

type EmergencyScreenNavigationProp = StackNavigationProp<
  PatientTabsParamList,
  'Emergency'
>;

interface Props {
  navigation: EmergencyScreenNavigationProp;
}

const EmergencyScreen: React.FC<Props> = ({ navigation }) => {

  const handleCall = (number: string) => {
    const url = `tel:${number}`;
    Linking.canOpenURL(url)
      .then(supported => {
        if (!supported) {
          Alert.alert('Error', 'Calling is not supported on this device.');
        } else {
          return Linking.openURL(url);
        }
      })
      .catch(err => console.error('An error occurred', err));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
            <Ionicons name="alert-circle" size={40} color={Colors.emergency} />
            <Text style={styles.headerTitle}>Emergency Assistance</Text>
            <Text style={styles.headerSubtitle}>Stay calm. Help is on the way.</Text>
        </View>

        {/* Main Emergency Call Card */}
        <TouchableOpacity onPress={() => handleCall(EMERGENCY_NUMBER)} activeOpacity={0.8}>
            <LinearGradient
                colors={[Colors.error, Colors.emergency]}
                style={styles.emergencyCard}
            >
                <Ionicons name="call" size={32} color={Colors.text.inverse} />
                <Text style={styles.emergencyCardTitle}>CALL EMERGENCY SERVICES</Text>
                <Text style={styles.emergencyCardNumber}>{EMERGENCY_NUMBER}</Text>
            </LinearGradient>
        </TouchableOpacity>

        {/* Location Card */}
        <Card style={styles.card}>
            <Text style={styles.cardTitle}>Your Current Location</Text>
            <View style={styles.locationInfo}>
                <Ionicons name="location-sharp" size={24} color={Colors.info} />
                <Text style={styles.locationText}>{MOCK_LOCATION}</Text>
            </View>
            <Button 
                title="Share My Location"
                onPress={() => Alert.alert('Share Location', 'Location sharing feature would be implemented here.')}
                variant="outline"
                leftIcon={<Ionicons name="share-social-outline" size={16} color={Colors.accent} />}
            />
        </Card>

        {/* Emergency Contacts */}
        <Card style={styles.card}>
            <Text style={styles.cardTitle}>Emergency Contacts</Text>
            {MOCK_EMERGENCY_CONTACTS.map(contact => (
                <View key={contact.id} style={styles.contactRow}>
                    <View style={styles.contactInfo}>
                        <Text style={styles.contactName}>{contact.name}</Text>
                        <Text style={styles.contactRelationship}>{contact.relationship}</Text>
                    </View>
                    <Button 
                        title="Call"
                        onPress={() => handleCall(contact.phone)}
                        variant="primary"
                        size="small"
                        leftIcon={<Ionicons name="call-outline" size={16} color={Colors.text.inverse} />}
                    />
                </View>
            ))}
        </Card>

        {/* Nearby Facilities */}
        <Card style={styles.card}>
            <Text style={styles.cardTitle}>Nearby Emergency Rooms</Text>
            {MOCK_NEARBY_FACILITIES.map(facility => (
                <View key={facility.id} style={styles.facilityRow}>
                    <Ionicons name="business-outline" size={24} color={Colors.primaryDark} style={{marginRight: Spacing.md}} />
                    <View style={styles.facilityInfo}>
                        <Text style={styles.facilityName}>{facility.name}</Text>
                        <Text style={styles.facilityDistance}>{facility.distance} away • {facility.travelTime}</Text>
                    </View>
                    <Ionicons name="navigate-circle-outline" size={28} color={Colors.accent} />
                </View>
            ))}
        </Card>

        {/* Safety Tips */}
        <View style={styles.tipsSection}>
            <Text style={[styles.cardTitle, { paddingHorizontal: Spacing.md }]}>Quick Safety Tips</Text>
            <HorizontalScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tipsContainer}>
                {MOCK_SAFETY_TIPS.map(tip => (
                    <TouchableOpacity key={tip.id} onPress={() => Alert.alert(tip.title, 'Detailed first aid instructions would appear here.')}>
                        <Card style={styles.tipCard}>
                            <Ionicons name={tip.icon as any} size={28} color={tip.color} />
                            <Text style={styles.tipTitle}>{tip.title}</Text>
                        </Card>
                    </TouchableOpacity>
                ))}
            </HorizontalScrollView>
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
    padding: Layout.screen.paddingHorizontal,
    paddingBottom: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  headerTitle: {
    ...Typography.styles.h2,
    color: Colors.emergency,
    marginTop: Spacing.sm,
  },
  headerSubtitle: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  emergencyCard: {
    borderRadius: 16,
    padding: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
    ...Shadows.lg,
  },
  emergencyCardTitle: {
    ...Typography.styles.h3,
    color: Colors.text.inverse,
    fontWeight: 'bold',
    marginVertical: Spacing.sm,
  },
  emergencyCardNumber: {
    ...Typography.styles.h2,
    color: Colors.text.inverse,
    fontWeight: 'bold',
  },
  card: {
    marginBottom: Spacing.lg,
    padding: Spacing.md,
  },
  cardTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.md,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  locationText: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  contactRelationship: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  facilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  facilityInfo: {
    flex: 1,
  },
  facilityName: {
    ...Typography.styles.body1,
    fontWeight: '500',
    color: Colors.primaryDark,
  },
  facilityDistance: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  tipsSection: {
    marginBottom: Spacing.lg,
  },
  tipsContainer: {
    paddingLeft: Spacing.md,
    paddingRight: Spacing.xs,
  },
  tipCard: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  tipTitle: {
    ...Typography.styles.caption,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginTop: Spacing.sm,
    textAlign: 'center',
  }
});

export default EmergencyScreen;