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
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { PatientStackParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { Card, Button } from '../../components/common';

// --- Mock Data ---
const mockProvider = {
  id: '1',
  name: 'Dr. Jane Wanjiku',
  specialty: 'General Practitioner',
};

const mockServices = [
  { id: 's1', name: 'General Consultation', duration: 30, price: 2500 },
  { id: 's2', name: 'Follow-up Visit', duration: 20, price: 1500 },
  { id: 's3', name: 'Annual Check-up', duration: 45, price: 5000 },
];

// Mock available times for different days (Day of month as key)
const mockAvailableTimes: { [key: number]: string[] } = {
  18: ['09:00 AM', '09:30 AM', '11:00 AM', '02:00 PM', '02:30 PM'],
  19: ['10:00 AM', '10:30 AM', '03:00 PM'],
  22: ['09:00 AM', '09:30 AM', '10:00 AM', '11:30 AM', '04:00 PM', '04:30 PM'],
  23: [], // No available slots
  24: ['09:30 AM', '11:00 AM', '02:30 PM', '03:30 PM'],
};
// --- End Mock Data ---

type Props = StackScreenProps<PatientStackParamList, 'BookAppointment'>;

const BookAppointmentScreen: React.FC<Props> = ({ navigation, route }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(mockServices[0].id);
  const [selectedDate, setSelectedDate] = useState(new Date('2025-09-18'));
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [reason, setReason] = useState('');

  const availableTimes = useMemo(() => {
    return mockAvailableTimes[selectedDate.getDate()] || [];
  }, [selectedDate]);

  const selectedService = useMemo(() => {
    return mockServices.find(s => s.id === selectedServiceId);
  }, [selectedServiceId]);

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset time when date changes
  };
  
  const handleBookingConfirmation = () => {
    if (!selectedServiceId || !selectedTime) {
      Alert.alert('Incomplete Information', 'Please select a service and a time slot.');
      return;
    }
    
    Alert.alert(
      'Confirm Booking',
      `You are booking a "${selectedService?.name}" with ${mockProvider.name} on ${selectedDate.toDateString()} at ${selectedTime}.\n\nTotal: KES ${selectedService?.price.toLocaleString()}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Confirm', onPress: () => {
            Alert.alert('Booking Successful!', 'Your appointment has been confirmed.');
            navigation.goBack();
        }},
      ]
    );
  };
  
  // A simple calendar component for this screen
  const Calendar = () => {
    const today = new Date('2025-09-15'); // Mock today's date for consistency
    const days = Array.from({ length: 15 }, (_, i) => {
        const day = new Date(today);
        day.setDate(today.getDate() + i);
        return day;
    });

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.calendarContainer}>
            {days.map(day => {
                const isSelected = day.toDateString() === selectedDate.toDateString();
                const isAvailable = (mockAvailableTimes[day.getDate()] || []).length > 0;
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

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Provider Header */}
        <View style={styles.providerHeader}>
            <View style={styles.avatar}>
                <Ionicons name="person-outline" size={32} color={Colors.accent} />
            </View>
            <View>
                <Text style={styles.providerName}>{mockProvider.name}</Text>
                <Text style={styles.providerSpecialty}>{mockProvider.specialty}</Text>
            </View>
        </View>

        {/* Step 1: Select Service */}
        <Text style={styles.sectionTitle}>1. Select a Service</Text>
        {mockServices.map(service => (
            <TouchableOpacity key={service.id} onPress={() => setSelectedServiceId(service.id)}>
                <Card style={[styles.serviceCard, selectedServiceId === service.id && styles.selectedServiceCard]}>
                    <View style={styles.serviceInfo}>
                        <Text style={styles.serviceName}>{service.name}</Text>
                        <Text style={styles.serviceDetails}>{service.duration} mins • KES {service.price.toLocaleString()}</Text>
                    </View>
                    <View style={[styles.radioButton, selectedServiceId === service.id && styles.selectedRadio]}>
                        {selectedServiceId === service.id && <View style={styles.radioInner} />}
                    </View>
                </Card>
            </TouchableOpacity>
        ))}

        {/* Step 2: Choose Date & Time */}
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

        {/* Step 3: Reason for Visit */}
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

      {/* Footer */}
      <View style={styles.footer}>
        <Button
            title={`Confirm Booking • KES ${selectedService?.price.toLocaleString() || '0'}`}
            onPress={handleBookingConfirmation}
            variant="primary"
            size="large"
            fullWidth
            disabled={!selectedServiceId || !selectedTime}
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
    scrollContent: {
        padding: Layout.screen.paddingHorizontal,
        paddingBottom: 100, // Space for the footer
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