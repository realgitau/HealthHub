import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { ProviderTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { Card } from '../../components/common';
import Button from '../../components/common/Button';

// Mock Data
const mockSchedule = {
  '2025-09-14': [],
  '2025-09-15': [
    { id: 'a1', time: '09:00 AM', patient: 'Sarah Wanjiku', type: 'Consultation', status: 'confirmed' },
    { id: 'a2', time: '10:30 AM', patient: 'John Mwangi', type: 'Follow-up', status: 'pending' },
    { id: 'a3', time: '02:00 PM', patient: 'Grace Kimani', type: 'Check-up', status: 'confirmed' },
  ],
  '2025-09-16': [
    { id: 'b1', time: '11:00 AM', patient: 'David Kariuki', type: 'Consultation', status: 'confirmed' },
  ],
  '2025-09-17': [
    { id: 'c1', time: '09:30 AM', patient: 'Mary Njeri', type: 'New Patient', status: 'confirmed' },
    { id: 'c2', time: '10:00 AM', patient: 'Peter Omondi', type: 'Follow-up', status: 'confirmed' },
    { id: 'c3', time: '03:00 PM', patient: 'Fatuma Ali', type: 'Check-up', status: 'cancelled' },
  ],
  '2025-09-18': [],
};

type ProviderAppointmentsScreenNavigationProp = StackNavigationProp<
  ProviderTabsParamList,
  'Appointments'
>;

interface Props {
  navigation: ProviderAppointmentsScreenNavigationProp;
}

const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return Colors.success;
      case 'pending': return Colors.warning;
      case 'cancelled': return Colors.error;
      default: return Colors.text.secondary;
    }
};

const ProviderAppointmentsScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState(new Date('2025-09-15'));

  const getDaysOfWeek = (currentDate: Date) => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay() + 1); // Start from Monday
    return Array.from({ length: 7 }, (_, i) => {
        const day = new Date(startOfWeek);
        day.setDate(startOfWeek.getDate() + i);
        return day;
    });
  };
  
  const weekDays = getDaysOfWeek(selectedDate);
  const selectedDateString = selectedDate.toISOString().split('T')[0];
  const appointments = mockSchedule[selectedDateString as keyof typeof mockSchedule] || [];

  const renderScheduleItem = ({ item }: { item: any }) => (
    <TouchableOpacity onPress={() => navigation.navigate('AppointmentDetail', { appointmentId: item.id })}>
        <Card style={styles.appointmentCard}>
            <View style={[styles.statusIndicator, {backgroundColor: getStatusColor(item.status)}]} />
            <View style={styles.timeContainer}>
                <Text style={styles.timeText}>{item.time}</Text>
            </View>
            <View style={styles.detailsContainer}>
                <Text style={styles.patientName}>{item.patient}</Text>
                <Text style={styles.appointmentType}>{item.type}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
        </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Calendar Header */}
      <View style={styles.calendarContainer}>
        {weekDays.map(day => {
            const isSelected = day.toISOString().split('T')[0] === selectedDateString;
            return (
                <TouchableOpacity 
                    key={day.toISOString()} 
                    style={[styles.day, isSelected && styles.selectedDay]}
                    onPress={() => setSelectedDate(day)}
                >
                    <Text style={[styles.dayName, isSelected && styles.selectedText]}>
                        {day.toLocaleDateString('en-KE', { weekday: 'short' })}
                    </Text>
                    <Text style={[styles.dayNumber, isSelected && styles.selectedText]}>
                        {day.getDate()}
                    </Text>
                </TouchableOpacity>
            )
        })}
      </View>
      
      {/* Schedule List */}
      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id}
        renderItem={renderScheduleItem}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
            <Text style={styles.listHeader}>
                {appointments.length} appointments for {selectedDate.toDateString()}
            </Text>
        }
        ListEmptyComponent={
            <View style={styles.emptyContainer}>
                <Ionicons name="checkmark-done-circle-outline" size={64} color={Colors.gray[300]} />
                <Text style={styles.emptyTitle}>No Appointments</Text>
                <Text style={styles.emptySubtitle}>You have a free day!</Text>
                <Button 
                    title="Block Time"
                    onPress={() => Alert.alert('Block Time', 'Functionality to block time slots.')}
                    variant="outline"
                    style={{marginTop: Spacing.lg}}
                />
            </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  calendarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.md,
    backgroundColor: Colors.primaryLight,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  day: {
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: 12,
  },
  selectedDay: {
    backgroundColor: Colors.accent,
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
  listContent: {
    padding: Layout.screen.paddingHorizontal,
    flexGrow: 1,
  },
  listHeader: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginVertical: Spacing.md,
  },
  appointmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  statusIndicator: {
    width: 6,
    height: '100%',
    borderRadius: 3,
    marginRight: Spacing.md,
  },
  timeContainer: {
    marginRight: Spacing.lg,
  },
  timeText: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  detailsContainer: {
    flex: 1,
  },
  patientName: {
    ...Typography.styles.body1,
    fontWeight: '500',
    color: Colors.primaryDark,
  },
  appointmentType: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
    marginTop: Spacing['3xl'],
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

export default ProviderAppointmentsScreen;