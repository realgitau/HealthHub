import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { PatientStackParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { Card, Button } from '../../components/common';
import { useAuth } from '../../contexts/AuthContext';
import { useProvider, useCreateAppointment } from '../../hooks/useSupabaseData';

// --- Helper Functions for Dynamic Availability (Replaces Mock Data) ---

// Generates plausible time slots for a given day
const generateTimeSlots = (date: Date): string[] => {
  const dayOfWeek = date.getDay();
  // No slots on weekends for this example
  if (dayOfWeek === 0 || dayOfWeek === 6) return [];

  const slots = [];
  // Morning slots
  for (let hour = 9; hour < 12; hour++) {
    slots.push(`${String(hour).padStart(2, '0')}:00`);
    slots.push(`${String(hour).padStart(2, '0')}:30`);
  }
  // Afternoon slots
  for (let hour = 14; hour < 17; hour++) {
    slots.push(`${String(hour).padStart(2, '0')}:00`);
    slots.push(`${String(hour).padStart(2, '0')}:30`);
  }
  // Simulate some booked slots by removing a few randomly
  return slots.sort(() => 0.5 - Math.random()).slice(0, Math.floor(slots.length * 0.7));
};
// --- End Helper Functions ---

type Props = StackScreenProps<PatientStackParamList, 'BookAppointment'>;

const BookAppointmentScreen: React.FC<Props> = ({ navigation, route }) => {
  const { providerId } = route.params;
  const { profile: patientProfile } = useAuth();
  const { createAppointment, loading: bookingLoading, error: bookingError } = useCreateAppointment();

  // Fetch live provider data
  const { data: provider, loading: providerLoading, error: providerError } = useProvider(providerId);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  
  // Memoize generated time slots and services to prevent re-calculation on every render
  const availableTimes = useMemo(() => generateTimeSlots(selectedDate), [selectedDate]);
  const service = useMemo(() => {
    if (!provider) return null;
    return {
      id: 'consultation',
      name: 'General Consultation',
      duration: 30,
      price: provider.consultation_fee || 2000,
    };
  }, [provider]);

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset time when date changes
  };
  
  const handleBookingConfirmation = async () => {
    if (!patientProfile || !provider || !service || !selectedTime) {
      Alert.alert('Incomplete Information', 'Please ensure a provider, service, and time slot are selected.');
      return;
    }
    
    // Format date for Supabase (YYYY-MM-DD)
    const formattedDate = selectedDate.toISOString().split('T')[0];
    
    // Format time for Supabase (HH:MM:SS)
    const [hour, minute] = selectedTime.split(':');
    const formattedTime = `${hour}:${minute}:00`;

    Alert.alert(
      'Confirm Booking',
      `You are booking a "${service.name}" with ${provider.profiles?.full_name} on ${selectedDate.toDateString()} at ${selectedTime}.\n\nTotal: KES ${service.price.toLocaleString()}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Confirm & Book', 
          onPress: async () => {
            const result = await createAppointment({
              patient_id: patientProfile.id,
              provider_id: provider.id,
              appointment_date: formattedDate,
              appointment_time: formattedTime,
              reason_for_visit: reason || 'General Consultation',
              consultation_fee: service.price,
            });

            if (result) {
              Alert.alert('Booking Successful!', 'Your appointment has been confirmed and the provider has been notified.');
              navigation.goBack();
            } else {
              Alert.alert('Booking Failed', bookingError || 'An unexpected error occurred. Please try again.');
            }
          }
        },
      ]
    );
  };
  
  // A simple calendar component for this screen
  const Calendar = () => {
    const today = new Date();
    const days = Array.from({ length: 14 }, (_, i) => {
        const day = new Date(today);
        day.setDate(today.getDate() + i);
        return day;
    });

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.calendarContainer}>
            {days.map(day => {
                const isSelected = day.toDateString() === selectedDate.toDateString();
                const isAvailable = generateTimeSlots(day).length > 0;
                return (
                    <TouchableOpacity 
                        key={day.toISOString()}
                        style={[styles.day, isSelected && styles.selectedDay, !isAvailable && styles.disabledDay]}
                        onPress={() => handleDateChange(day)}
                        disabled={!isAvailable}
                    >
                        <Text style={[styles.dayName, isSelected && styles.selectedText]}>{day.toLocaleDateString('en-KE', { weekday: 'short' })}</Text>
                        <Text style={[styles.dayNumber, isSelected && styles.selectedText]}>{day.getDate()}</Text>
                    </TouchableOpacity>
                )
            })}
        </ScrollView>
    )
  };

  // Loading and Error States for provider fetching
  if (providerLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centeredContainer}>
          <ActivityIndicator size="large" color={Colors.accent} />
          <Text style={styles.loadingText}>Loading Provider Details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (providerError || !provider || !service) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centeredContainer}>
          <Ionicons name="alert-circle-outline" size={48} color={Colors.error} />
          <Text style={styles.errorText}>Failed to load provider.</Text>
          <Button title="Go Back" onPress={() => navigation.goBack()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.providerHeader}>
            <View style={styles.avatar}>
                <Ionicons name="person-outline" size={32} color={Colors.accent} />
            </View>
            <View>
                <Text style={styles.providerName}>{provider.profiles?.full_name}</Text>
                <Text style={styles.providerSpecialty}>{provider.specialization}</Text>
            </View>
        </View>

        <Text style={styles.sectionTitle}>1. Service Details</Text>
        <Card style={[styles.serviceCard, styles.selectedServiceCard]}>
            <View style={styles.serviceInfo}>
                <Text style={styles.serviceName}>{service.name}</Text>
                <Text style={styles.serviceDetails}>{service.duration} mins • KES {service.price.toLocaleString()}</Text>
            </View>
            <View style={[styles.radioButton, styles.selectedRadio]}>
                <View style={styles.radioInner} />
            </View>
        </Card>

        <Text style={styles.sectionTitle}>2. Choose Date & Time</Text>
        <Calendar />

        <View style={styles.timeSlotGrid}>
            {availableTimes.length > 0 ? availableTimes.map(time => (
                <TouchableOpacity 
                    key={time}
                    style={[styles.timeSlot, selectedTime === time && styles.selectedTimeSlot]}
                    onPress={() => setSelectedTime(time)}
                >
                    <Text style={[styles.timeSlotText, selectedTime === time && styles.selectedTimeSlotText]}>{time}</Text>
                </TouchableOpacity>
            )) : (
                <Text style={styles.noSlotsText}>No available slots for this day.</Text>
            )}
        </View>

        <Text style={styles.sectionTitle}>3. Reason for Visit (Optional)</Text>
        <TextInput
            style={styles.reasonInput}
            placeholder="e.g. Annual check-up, feeling unwell..."
            placeholderTextColor={Colors.text.tertiary}
            value={reason}
            onChangeText={setReason}
            multiline
        />
      </ScrollView>

      <View style={styles.footer}>
        <Button
            title={bookingLoading ? "Booking..." : `Confirm Booking • KES ${service.price.toLocaleString()}`}
            onPress={handleBookingConfirmation}
            variant="primary"
            size="large"
            fullWidth
            loading={bookingLoading}
            disabled={!selectedTime || bookingLoading}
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
    },
    scrollContent: {
        padding: Layout.screen.paddingHorizontal,
        paddingBottom: 100,
    },
    providerHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: Colors.accent + '20',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    providerName: {
        ...Typography.styles.h3,
        color: Colors.primaryDark,
    },
    providerSpecialty: {
        ...Typography.styles.body1,
        color: Colors.text.secondary,
    },
    sectionTitle: {
        ...Typography.styles.h4,
        color: Colors.primaryDark,
        marginTop: Spacing.lg,
        marginBottom: Spacing.md,
    },
    serviceCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedServiceCard: {
        borderColor: Colors.accent,
        backgroundColor: Colors.accent + '05',
    },
    serviceInfo: {
        flex: 1,
    },
    serviceName: {
        ...Typography.styles.body1,
        fontWeight: '600',
        color: Colors.primaryDark,
    },
    serviceDetails: {
        ...Typography.styles.caption,
        color: Colors.text.secondary,
        marginTop: 2,
    },
    radioButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: Colors.gray[300],
        justifyContent: 'center',
        alignItems: 'center',
    },
    selectedRadio: {
        borderColor: Colors.accent,
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: Colors.accent,
    },
    calendarContainer: {
        paddingBottom: Spacing.md,
    },
    day: {
        alignItems: 'center',
        padding: Spacing.sm,
        borderRadius: 12,
        marginRight: Spacing.sm,
        backgroundColor: Colors.surface,
        minWidth: 60,
    },
    selectedDay: {
        backgroundColor: Colors.accent,
    },
    disabledDay: {
        opacity: 0.4,
        backgroundColor: Colors.gray[200],
    },
    dayName: {
        ...Typography.styles.caption,
        textTransform: 'uppercase',
        color: Colors.text.secondary,
    },
    dayNumber: {
        ...Typography.styles.h4,
        color: Colors.primaryDark,
    },
    selectedText: {
        color: Colors.text.inverse,
    },
    timeSlotGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: Spacing.md,
    },
    timeSlot: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: 8,
        backgroundColor: Colors.surface,
        marginRight: Spacing.sm,
        marginBottom: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.gray[200],
    },
    selectedTimeSlot: {
        backgroundColor: Colors.accent,
        borderColor: Colors.accent,
    },
    timeSlotText: {
        ...Typography.styles.body1,
        fontWeight: '500',
        color: Colors.primaryDark,
    },
    selectedTimeSlotText: {
        color: Colors.text.inverse,
    },
    noSlotsText: {
        ...Typography.styles.body1,
        color: Colors.text.tertiary,
        fontStyle: 'italic',
    },
    reasonInput: {
        backgroundColor: Colors.surface,
        borderRadius: 12,
        padding: Spacing.md,
        ...Typography.styles.body1,
        minHeight: 100,
        textAlignVertical: 'top',
        borderWidth: 1,
        borderColor: Colors.gray[200],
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

export default BookAppointmentScreen;