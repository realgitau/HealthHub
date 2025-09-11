import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProviderTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout, Shadows } from '../../constants/theme';
import SearchBar from '../../components/provider/SearchBar';
import PatientListItem, { Patient } from '../../components/provider/PatientListItem';
import { useAppointments } from '../../hooks/useSupabaseData';
import { useAuth } from '../../contexts/AuthContext';

// Transform appointments to patient list
const transformAppointmentsToPatients = (appointments: any[]): Patient[] => {
  const patientMap = new Map<string, Patient>();
  
  appointments.forEach(appointment => {
    const patientId = appointment.patient_id;
    const patientName = appointment.patient?.full_name || 'Patient';
    const appointmentDate = appointment.appointment_date;
    
    if (!patientMap.has(patientId)) {
      patientMap.set(patientId, {
        id: patientId,
        name: patientName,
        lastVisit: appointmentDate,
        hasAlerts: appointment.status === 'cancelled' || appointment.status === 'no_show',
      });
    } else {
      // Update with most recent visit
      const existingPatient = patientMap.get(patientId)!;
      if (new Date(appointmentDate) > new Date(existingPatient.lastVisit)) {
        existingPatient.lastVisit = appointmentDate;
        existingPatient.hasAlerts = appointment.status === 'cancelled' || appointment.status === 'no_show';
      }
    }
  });
  
  return Array.from(patientMap.values()).sort((a, b) => 
    new Date(b.lastVisit).getTime() - new Date(a.lastVisit).getTime()
  );
};

type PatientsScreenNavigationProp = StackNavigationProp<
  ProviderTabsParamList,
  'Patients'
>;

interface Props {
  navigation: PatientsScreenNavigationProp;
}

const PatientsScreen: React.FC<Props> = ({ navigation }) => {
  const { profile } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const insets = useSafeAreaInsets();
  
  // Fetch all appointments for this provider
  const { data: appointments, loading, error } = useAppointments(profile?.id, 'provider');
  
  // Transform appointments to patient list
  const allPatients = useMemo(() => {
    if (!appointments) return [];
    return transformAppointmentsToPatients(appointments);
  }, [appointments]);

  const filteredPatients = useMemo(() => {
    if (!searchQuery) {
      return allPatients;
    }
    return allPatients.filter(patient =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, allPatients]);

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
        <Ionicons name="people-outline" size={64} color={Colors.gray[300]} />
        <Text style={styles.emptyTitle}>No Patients Found</Text>
        <Text style={styles.emptySubtitle}>
          {searchQuery ? 'Try adjusting your search.' : 'Add a new patient to get started.'}
        </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          placeholder="Search for a patient..."
          style={{ paddingTop: insets.top }}
        />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.accent} />
          <Text style={styles.loadingText}>Loading patients...</Text>
        </View>
      </View>
    );
  }
  
  if (error) {
    return (
      <View style={styles.container}>
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          placeholder="Search for a patient..."
          style={{ paddingTop: insets.top }}
        />
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={48} color={Colors.error} />
          <Text style={styles.errorText}>Failed to load patients</Text>
          <Text style={styles.errorSubtext}>{error}</Text>
        </View>
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        placeholder="Search for a patient..."
        style={{ paddingTop: insets.top }}
      />
      
      <FlatList
        data={filteredPatients}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PatientListItem
            patient={item}
            onPress={() => navigation.navigate('PatientDetail', { patientId: item.id })}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
      />

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => Alert.alert('Add Patient', 'Navigate to the New Patient form.')}
      >
        <Ionicons name="add" size={32} color={Colors.text.inverse} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    padding: Spacing.md,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
    paddingBottom: 100, // Offset for FAB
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
  fab: {
    position: 'absolute',
    right: Spacing.lg,
    bottom: Spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.lg,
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
    color: Colors.error,
    marginTop: Spacing.md,
  },
  errorSubtext: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
});

export default PatientsScreen;