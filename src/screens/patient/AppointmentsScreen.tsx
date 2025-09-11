import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { PatientTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import AppointmentCard from '../../components/patient/AppointmentCard';
import Button from '../../components/common/Button';
import { useAppointments } from '../../hooks/useSupabaseData';
import type { AppointmentWithDetails } from '../../types/supabase';

// Transform Supabase appointment data to match component interface
const transformAppointment = (appointment: AppointmentWithDetails) => ({
  id: appointment.id,
  provider: {
    name: appointment.provider_profiles?.profiles?.full_name || 'Healthcare Provider',
    specialty: appointment.provider_profiles?.specialization || 'General Practice',
  },
  date: appointment.appointment_date,
  time: appointment.appointment_time,
  type: appointment.reason_for_visit || 'Consultation',
  status: appointment.status,
  location: appointment.provider_profiles?.clinic_name || 'Clinic',
  address: appointment.provider_profiles?.profiles?.city || 'Nairobi',
});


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
  
  // Fetch all appointments from Supabase
  const { data: allAppointments, loading, error } = useAppointments();
  
  // Separate upcoming and past appointments
  const { upcomingAppointments, pastAppointments } = useMemo(() => {
    if (!allAppointments) return { upcomingAppointments: [], pastAppointments: [] };
    
    const today = new Date().toISOString().split('T')[0];
    
    const upcoming = allAppointments
      .filter(apt => apt.appointment_date >= today && ['scheduled', 'confirmed'].includes(apt.status))
      .map(transformAppointment)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    const past = allAppointments
      .filter(apt => apt.appointment_date < today || ['completed', 'cancelled', 'no_show'].includes(apt.status))
      .map(transformAppointment)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return { upcomingAppointments: upcoming, pastAppointments: past };
  }, [allAppointments]);
  
  const data = activeTab === 'upcoming' ? upcomingAppointments : pastAppointments;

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
              Upcoming ({upcomingAppointments.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.segment, activeTab === 'past' && styles.activeSegment]}
            onPress={() => setActiveTab('past')}
          >
            <Text style={[styles.segmentText, activeTab === 'past' && styles.activeText]}>
              Past ({pastAppointments.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.accent} />
          <Text style={styles.loadingText}>Loading appointments...</Text>
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={48} color={Colors.error} />
          <Text style={styles.errorText}>Failed to load appointments</Text>
          <Text style={styles.errorSubtext}>{error}</Text>
        </View>
      ) : (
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
      )}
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
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Spacing.xl,
  },
  loadingText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingHorizontal: Layout.screen.paddingHorizontal,
  },
  errorText: {
    ...Typography.styles.body1,
    color: Colors.error,
    fontWeight: '600',
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  errorSubtext: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
});

export default AppointmentsScreen;