import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { ProviderStackParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { usePatientProfile, useAppointments } from '../../hooks/useSupabaseData';
import { Card, Button } from '../../components/common';

type Props = StackScreenProps<ProviderStackParamList, 'PatientDetail'>;

const PatientDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { patientId } = route.params;
  const { data: patient, loading, error } = usePatientProfile(patientId);
  const { data: appointments, loading: appointmentsLoading } = useAppointments(patientId, 'patient');

  const upcomingAppointments = appointments?.filter(a => new Date(a.appointment_date) >= new Date()) || [];
  const pastAppointments = appointments?.filter(a => new Date(a.appointment_date) < new Date()) || [];

  if (loading) {
    return (
      <View style={styles.centeredContainer}>
        <ActivityIndicator size="large" color={Colors.accent} />
        <Text style={styles.loadingText}>Loading patient details...</Text>
      </View>
    );
  }

  if (error || !patient) {
    return (
      <View style={styles.centeredContainer}>
        <Ionicons name="alert-circle-outline" size={48} color={Colors.error} />
        <Text style={styles.errorText}>Could not load patient information.</Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{patient.full_name}</Text>
          <Text style={styles.detailText}>Joined: {new Date(patient.created_at).toLocaleDateString()}</Text>
        </View>

        {/* Contact Info Card */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Contact Information</Text>
          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{patient.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{patient.phone || 'Not provided'}</Text>
          </View>
        </Card>
        
        {/* Upcoming Appointments */}
        <Card style={styles.card}>
            <Text style={styles.cardTitle}>Upcoming Appointments</Text>
            {appointmentsLoading ? <ActivityIndicator/> : upcomingAppointments.length > 0 ? (
                upcomingAppointments.map(app => (
                    <View key={app.id} style={styles.appointmentItem}>
                        <Text>{new Date(app.appointment_date).toDateString()} @ {app.appointment_time}</Text>
                        <Text style={{textTransform: 'capitalize'}}>{app.status}</Text>
                    </View>
                ))
            ) : <Text>No upcoming appointments.</Text>}
        </Card>

      </ScrollView>
      <View style={styles.footer}>
        <Button
          title="Send Message"
          onPress={() => navigation.navigate('Chat', { conversationId: patient.id, patientName: patient.full_name || 'Patient' })}
          variant="primary"
          fullWidth
          size="large"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centeredContainer: {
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
  errorText: {
    ...Typography.styles.h4,
    color: Colors.error,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  scrollContent: {
    padding: Layout.screen.paddingHorizontal,
    paddingBottom: 100,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  name: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
  },
  detailText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  card: {
    marginBottom: Spacing.lg,
  },
  cardTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  infoText: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    marginLeft: Spacing.md,
  },
  appointmentItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: Spacing.sm,
      borderBottomWidth: 1,
      borderColor: Colors.gray[100]
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderColor: Colors.gray[200],
  },
});

export default PatientDetailScreen;