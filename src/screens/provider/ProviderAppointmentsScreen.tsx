import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { ProviderTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { Card } from '../../components/common';
import Button from '../../components/common/Button';
import { useAppointments } from '../../hooks/useSupabaseData';
import { useAuth } from '../../contexts/AuthContext';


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
  const { profile } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date());
  
  // Fetch appointments from Supabase
  const { data: allAppointments, loading, error } = useAppointments(profile?.id, 'provider');

  const getDaysOfWeek = (currentDate: Date) => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay() + 1); // Start from Monday
    return Array.from({ length: 7 }, (_, i) => {
        const day = new Date(startOfWeek);
        day.setDate(startOfWeek.getDate() + i);
        return day;
    });
  };
  
  const weekDays = getDaysOfWeek(currentWeekStart);
  const selectedDateString = selectedDate.toISOString().split('T')[0];
  
  // Filter appointments for the selected date
  const appointments = useMemo(() => {
    if (!allAppointments) return [];
    
    return allAppointments
      .filter(apt => apt.appointment_date === selectedDateString)
      .map(apt => ({
        id: apt.id,
        time: apt.appointment_time,
        patient: apt.patient?.full_name || 'Patient',
        type: apt.reason_for_visit || 'Consultation',
        status: apt.status,
      }))
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [allAppointments, selectedDateString]);
  
  // Navigation functions for week scrolling
  const goToPreviousWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeekStart(newDate);
  };
  
  const goToNextWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeekStart(newDate);
  };
  
  const goToToday = () => {
    const today = new Date();
    setCurrentWeekStart(today);
    setSelectedDate(today);
  };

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
      {/* Calendar Header with Navigation */}
      <View style={styles.calendarHeader}>
        <View style={styles.calendarNavigation}>
          <TouchableOpacity onPress={goToPreviousWeek} style={styles.navButton}>
            <Ionicons name="chevron-back" size={20} color={Colors.accent} />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={goToToday} style={styles.todayButton}>
            <Text style={styles.todayButtonText}>Today</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={goToNextWeek} style={styles.navButton}>
            <Ionicons name="chevron-forward" size={20} color={Colors.accent} />
          </TouchableOpacity>
        </View>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.calendarContainer}
        >
          {weekDays.map(day => {
              const isSelected = day.toISOString().split('T')[0] === selectedDateString;
              const isToday = day.toDateString() === new Date().toDateString();
              const dayAppointments = allAppointments?.filter(apt => apt.appointment_date === day.toISOString().split('T')[0]) || [];
              
              return (
                  <TouchableOpacity 
                      key={day.toISOString()} 
                      style={[
                        styles.day, 
                        isSelected && styles.selectedDay,
                        isToday && !isSelected && styles.todayDay
                      ]}
                      onPress={() => setSelectedDate(day)}
                  >
                      <Text style={[styles.dayName, isSelected && styles.selectedText]}>
                          {day.toLocaleDateString('en-KE', { weekday: 'short' })}
                      </Text>
                      <Text style={[styles.dayNumber, isSelected && styles.selectedText]}>
                          {day.getDate()}
                      </Text>
                      {dayAppointments.length > 0 && (
                        <View style={[styles.appointmentIndicator, isSelected && styles.selectedIndicator]}>
                          <Text style={[styles.appointmentCount, isSelected && styles.selectedIndicatorText]}>
                            {dayAppointments.length}
                          </Text>
                        </View>
                      )}
                  </TouchableOpacity>
              )
          })}
        </ScrollView>
      </View>
      
      {/* Schedule List */}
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
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  calendarHeader: {
    backgroundColor: Colors.primaryLight,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
    paddingVertical: Spacing.sm,
  },
  calendarNavigation: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Layout.screen.paddingHorizontal,
    paddingBottom: Spacing.sm,
  },
  navButton: {
    padding: Spacing.sm,
    marginHorizontal: Spacing.md,
  },
  todayButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    backgroundColor: Colors.accent + '20',
    borderRadius: 16,
    marginHorizontal: Spacing.lg,
  },
  todayButtonText: {
    ...Typography.styles.caption,
    color: Colors.accent,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  calendarContainer: {
    flexDirection: 'row',
    paddingHorizontal: Layout.screen.paddingHorizontal,
    paddingBottom: Spacing.md,
  },
  day: {
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: 12,
    marginRight: Spacing.sm,
    minWidth: 60,
    backgroundColor: Colors.surface,
    position: 'relative',
  },
  selectedDay: {
    backgroundColor: Colors.accent,
  },
  todayDay: {
    borderWidth: 2,
    borderColor: Colors.accent,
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
  },
  appointmentIndicator: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: Colors.accent,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedIndicator: {
    backgroundColor: Colors.surface,
  },
  appointmentCount: {
    ...Typography.styles.caption,
    color: Colors.text.inverse,
    fontSize: 10,
    fontWeight: 'bold',
  },
  selectedIndicatorText: {
    color: Colors.accent,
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

export default ProviderAppointmentsScreen;