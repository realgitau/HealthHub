import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { PatientTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import AppointmentCard from '../../components/patient/AppointmentCard';
import Button from '../../components/common/Button';

// Mock Data
const mockUpcomingAppointments = [
  {
    id: '1',
    provider: { name: 'Dr. Jane Wanjiku', specialty: 'General Practitioner' },
    date: '2025-09-15',
    time: '2:30 PM',
    type: 'Consultation',
    status: 'confirmed',
  },
  {
    id: '2',
    provider: { name: 'Nairobi Dental Clinic', specialty: 'Dentist' },
    date: '2025-09-22',
    time: '11:00 AM',
    type: 'Check-up',
    status: 'confirmed',
  },
];

const mockPastAppointments = [
  {
    id: '3',
    provider: { name: 'Dr. John Mbugua', specialty: 'Cardiologist' },
    date: '2025-08-20',
    time: '09:00 AM',
    type: 'Follow-up',
    status: 'completed',
  },
  {
    id: '4',
    provider: { name: 'Dr. Jane Wanjiku', specialty: 'General Practitioner' },
    date: '2025-07-11',
    time: '10:00 AM',
    type: 'Consultation',
    status: 'cancelled',
  },
];


type AppointmentsScreenNavigationProp = StackNavigationProp<
  PatientTabsParamList,
  'Appointments'
>;

interface Props {
  navigation: AppointmentsScreenNavigationProp;
}

type ActiveTab = 'upcoming' | 'past';

const AppointmentsScreen: React.FC<Props> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('upcoming');

  const data = activeTab === 'upcoming' ? mockUpcomingAppointments : mockPastAppointments;

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
        <Ionicons name={activeTab === 'upcoming' ? 'calendar-outline' : 'archive-outline'} size={64} color={Colors.gray[300]} />
        <Text style={styles.emptyTitle}>
            No {activeTab} appointments
        </Text>
        <Text style={styles.emptySubtitle}>
            {activeTab === 'upcoming' 
                ? 'Your new appointments will appear here.'
                : 'Your previous appointments will be listed here.'}
        </Text>
        {activeTab === 'upcoming' && (
            <Button 
                title='Book a New Appointment'
                onPress={() => navigation.navigate('Search')}
                variant='primary'
                style={{marginTop: Spacing.lg}}
            />
        )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Segmented Control */}
      <View style={styles.header}>
        <View style={styles.segmentedControl}>
          <TouchableOpacity
            style={[styles.segment, activeTab === 'upcoming' && styles.activeSegment]}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text style={[styles.segmentText, activeTab === 'upcoming' && styles.activeText]}>
              Upcoming ({mockUpcomingAppointments.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.segment, activeTab === 'past' && styles.activeSegment]}
            onPress={() => setActiveTab('past')}
          >
            <Text style={[styles.segmentText, activeTab === 'past' && styles.activeText]}>
              Past ({mockPastAppointments.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AppointmentCard
            appointment={item}
            isUpcoming={activeTab === 'upcoming'}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Layout.screen.paddingHorizontal,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.primaryLight,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeSegment: {
    backgroundColor: Colors.accent,
  },
  segmentText: {
    ...Typography.styles.button,
    fontSize: 14,
    color: Colors.primaryDark,
  },
  activeText: {
    color: Colors.text.inverse,
  },
  listContent: {
    padding: Layout.screen.paddingHorizontal,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  emptyTitle: {
    ...Typography.styles.h3,
    color: Colors.primaryDark,
    marginTop: Spacing.md,
  },
  emptySubtitle: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  }
});

export default AppointmentsScreen;