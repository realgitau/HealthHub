import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { PatientTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout, Shadows } from '../../constants/theme';
import { Card, Button, VapiWidget } from '../../components/common'; // Import VapiWidget
import { useAuth } from '../../contexts/AuthContext';
import { useUpcomingAppointments, useNotifications } from '../../hooks/useSupabaseData';

type PatientDashboardScreenNavigationProp = StackNavigationProp<
  PatientTabsParamList,
  'Dashboard'
>;

interface Props {
  navigation: PatientDashboardScreenNavigationProp;
}

const { width: screenWidth } = Dimensions.get('window');

const PatientDashboardScreen: React.FC<Props> = ({ navigation }) => {
  const { profile } = useAuth();
  const [currentLocation, setCurrentLocation] = useState('Nairobi, Kenya');
  const [weatherTemp, setWeatherTemp] = useState(24);
  const [isWidgetVisible, setIsWidgetVisible] = useState(false); // State for Vapi widget visibility

  // ... (rest of the existing state and hooks)
  const { data: upcomingAppointments, loading: appointmentsLoading, error: appointmentsError } = useUpcomingAppointments();
  const { data: notifications, loading: notificationsLoading } = useNotifications();

  // Get the next upcoming appointment
  const nextAppointment = upcomingAppointments?.[0] || null;

  const quickActions = [
    {
      id: 1,
      title: 'Find Doctor',
      description: 'Search healthcare providers',
      icon: 'search',
      color: Colors.accent,
      onPress: () => navigation.navigate('Search'),
      isPrimary: true,
    },
    {
      id: 2,
      title: 'Emergency',
      description: 'Quick emergency access',
      icon: 'medical',
      color: Colors.emergency,
      onPress: () => navigation.navigate('Emergency'),
    },
    {
      id: 3,
      title: 'Appointments',
      description: 'View your appointments',
      icon: 'calendar',
      color: Colors.info,
      onPress: () => navigation.navigate('Appointments'),
    },
    {
      id: 4,
      title: 'Telemedicine',
      description: 'Coming soon',
      icon: 'videocam',
      color: Colors.gray[400],
      onPress: () => Alert.alert('Coming Soon', 'Telemedicine feature will be available soon!'),
      isDisabled: true,
    },
  ];
  
  // ... (rest of the existing functions and data transformations)
    const formatAppointmentDate = (dateStr: string) => {
    const appointmentDate = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (appointmentDate.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (appointmentDate.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return appointmentDate.toLocaleDateString();
    }
  };

  const healthTips = [
    {
      id: 1,
      title: 'Stay Hydrated',
      description: 'Drink at least 8 glasses of water daily, especially important in Nairobi\'s climate.',
      icon: 'water',
      color: Colors.info,
    },
    {
      id: 2,
      title: 'Regular Exercise',
      description: 'Take a 30-minute walk daily. The weather is perfect for outdoor activities.',
      icon: 'walk',
      color: Colors.success,
    },
    {
      id: 3,
      title: 'Health Checkup',
      description: 'Schedule your annual health checkup with a trusted provider.',
      icon: 'heart',
      color: Colors.accent,
    },
  ];

  const recentActivity = notifications?.slice(0, 3).map(notification => ({
    id: notification.id,
    action: notification.message,
    time: new Date(notification.created_at).toLocaleDateString(),
  })) || [
    { id: '1', action: 'Welcome to HealthHub!', time: 'Today' },
    { id: '2', action: 'Complete your profile for better recommendations', time: 'Today' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ... (All existing JSX for the dashboard goes here, unchanged) ... */}
        
        {/* Header Section */}
        <LinearGradient
          colors={[Colors.primaryLight, Colors.background]}
          style={styles.headerGradient}
        >
          <View style={styles.header}>
            <View style={styles.locationSection}>
              <View style={styles.locationInfo}>
                <Ionicons name="location" size={16} color={Colors.primaryDark} />
                <Text style={styles.locationText}>{currentLocation}</Text>
                <TouchableOpacity>
                  <Ionicons name="chevron-down" size={16} color={Colors.primaryDark} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.weatherWidget}>
              <Ionicons name="sunny" size={20} color={Colors.warning} />
              <Text style={styles.weatherText}>{weatherTemp}°C</Text>
              <Text style={styles.weatherDesc}>Perfect weather for a health walk!</Text>
            </View>

            <View style={styles.searchSection}>
              <TouchableOpacity 
                style={styles.searchBar}
                onPress={() => navigation.navigate('Search')}
              >
                <Ionicons name="search" size={20} color={Colors.text.tertiary} />
                <Text style={styles.searchPlaceholder}>Find healthcare near you</Text>
                <Ionicons name="mic" size={18} color={Colors.text.tertiary} />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        {/* Quick Actions Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[
                  styles.quickActionCard,
                  action.isPrimary && styles.primaryActionCard,
                  action.isDisabled && styles.disabledActionCard,
                ]}
                onPress={action.onPress}
                disabled={action.isDisabled}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.actionIconContainer,
                  { backgroundColor: action.color + '20' }
                ]}>
                  <Ionicons name={action.icon as any} size={24} color={action.color} />
                </View>
                <Text style={[
                  styles.actionTitle,
                  action.isDisabled && styles.disabledText
                ]}>
                  {action.title}
                </Text>
                <Text style={[
                  styles.actionDescription,
                  action.isDisabled && styles.disabledText
                ]}>
                  {action.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Upcoming Appointment */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Next Appointment</Text>
            <Button
              title="View All"
              onPress={() => navigation.navigate('Appointments')}
              variant="ghost"
              size="small"
            />
          </View>
          
          {appointmentsLoading ? (
            <Card style={styles.appointmentCard} shadow="md">
              <View style={{ alignItems: 'center', padding: Spacing.lg }}>
                <ActivityIndicator size="large" color={Colors.accent} />
                <Text style={styles.loadingText}>Loading appointments...</Text>
              </View>
            </Card>
          ) : appointmentsError ? (
            <Card style={styles.appointmentCard} shadow="md">
              <View style={{ alignItems: 'center', padding: Spacing.lg }}>
                <Ionicons name="alert-circle" size={48} color={Colors.error} />
                <Text style={styles.errorText}>Failed to load appointments</Text>
                <Text style={styles.errorSubtext}>{appointmentsError}</Text>
              </View>
            </Card>
          ) : nextAppointment ? (
            <Card style={styles.appointmentCard} shadow="md">
              <View style={styles.appointmentHeader}>
                <View style={styles.providerInfo}>
                  <View style={styles.providerAvatar}>
                    <Ionicons name="person" size={24} color={Colors.accent} />
                  </View>
                  <View style={styles.providerDetails}>
                    <Text style={styles.providerName}>
                      {nextAppointment.provider_profiles?.profiles?.full_name || 'Healthcare Provider'}
                    </Text>
                    <Text style={styles.providerSpecialty}>
                      {nextAppointment.provider_profiles?.specialization || 'General Practice'}
                    </Text>
                  </View>
                </View>
                <View style={styles.appointmentActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="call" size={16} color={Colors.success} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="chatbubble" size={16} color={Colors.info} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.appointmentDetails}>
                <View style={styles.appointmentInfo}>
                  <Ionicons name="time" size={16} color={Colors.text.secondary} />
                  <Text style={styles.appointmentText}>
                    {formatAppointmentDate(nextAppointment.appointment_date)}, {nextAppointment.appointment_time}
                  </Text>
                </View>
                <View style={styles.appointmentInfo}>
                  <Ionicons name="location" size={16} color={Colors.text.secondary} />
                  <Text style={styles.appointmentText}>
                    {nextAppointment.provider_profiles?.clinic_name || 'Clinic'} • 
                    {nextAppointment.provider_profiles?.profiles?.city || 'Nairobi'}
                  </Text>
                </View>
              </View>

              <View style={styles.appointmentFooter}>
                <Button
                  title="Get Directions"
                  onPress={() => Alert.alert('Directions', 'This would open maps navigation')}
                  variant="outline"
                  size="small"
                  leftIcon={<Ionicons name="navigate" size={16} color={Colors.accent} />}
                />
                <Button
                  title="Reschedule"
                  onPress={() => Alert.alert('Reschedule', 'Reschedule appointment options')}
                  variant="ghost"
                  size="small"
                />
              </View>
            </Card>
          ) : (
            <Card style={styles.appointmentCard} shadow="md">
              <View style={{ alignItems: 'center', padding: Spacing.lg }}>
                <Ionicons name="calendar-outline" size={48} color={Colors.text.tertiary} />
                <Text style={styles.emptyText}>No upcoming appointments</Text>
                <Text style={styles.emptySubtext}>Book an appointment to get started</Text>
                <Button
                  title="Find a Doctor"
                  onPress={() => navigation.navigate('Search')}
                  variant="primary"
                  size="small"
                  style={{ marginTop: Spacing.sm }}
                />
              </View>
            </Card>
          )}
        </View>

        {/* Health Insights */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Health Tips</Text>
            <TouchableOpacity>
              <Ionicons name="refresh" size={20} color={Colors.accent} />
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.healthTipsContainer}
          >
            {healthTips.map((tip) => (
              <Card key={tip.id} style={styles.healthTipCard} shadow="sm">
                <View style={[
                  styles.tipIconContainer,
                  { backgroundColor: tip.color + '20' }
                ]}>
                  <Ionicons name={tip.icon as any} size={20} color={tip.color} />
                </View>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.tipDescription}>{tip.description}</Text>
              </Card>
            ))}
          </ScrollView>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <Card style={styles.activityCard}>
            {recentActivity.map((activity, index) => (
              <View key={activity.id}>
                <View style={styles.activityItem}>
                  <View style={styles.activityDot} />
                  <View style={styles.activityContent}>
                    <Text style={styles.activityAction}>{activity.action}</Text>
                    <Text style={styles.activityTime}>{activity.time}</Text>
                  </View>
                </View>
                {index < recentActivity.length - 1 && <View style={styles.activityDivider} />}
              </View>
            ))}
          </Card>
        </View>

        {/* Health Stats Widget */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Overview</Text>
          <View style={styles.healthStatsGrid}>
            <Card style={styles.statCard}>
              <Ionicons name="footsteps" size={24} color={Colors.info} />
              <Text style={styles.statValue}>7,842</Text>
              <Text style={styles.statLabel}>Steps Today</Text>
            </Card>
            <Card style={styles.statCard}>
              <Ionicons name="heart" size={24} color={Colors.emergency} />
              <Text style={styles.statValue}>72</Text>
              <Text style={styles.statLabel}>Heart Rate</Text>
            </Card>
            <Card style={styles.statCard}>
              <Ionicons name="calendar" size={24} color={Colors.success} />
              <Text style={styles.statValue}>{upcomingAppointments?.length || 0}</Text>
              <Text style={styles.statLabel}>Appointments</Text>
            </Card>
          </View>
        </View>
      </ScrollView>

      {/* --- WIDGET IMPLEMENTATION STARTS HERE --- */}

      {/* Floating Action Button to launch the AI Assistant */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setIsWidgetVisible(true)}
      >
        <Ionicons name="call-outline" size={28} color={Colors.text.inverse} />
      </TouchableOpacity>

      {/* Vapi Widget Modal */}
      <VapiWidget
        visible={isWidgetVisible}
        onClose={() => setIsWidgetVisible(false)}
      />

      {/* --- WIDGET IMPLEMENTATION ENDS HERE --- */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // ... (all existing styles for the dashboard)
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  headerGradient: {
    paddingBottom: Spacing.lg,
  },
  header: {
    paddingHorizontal: Layout.screen.paddingHorizontal,
    paddingTop: Spacing.md,
  },
  locationSection: {
    marginBottom: Spacing.md,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    ...Typography.styles.body1,
    color: Colors.primaryDark,
    marginHorizontal: Spacing.xs,
    fontWeight: '500',
  },
  weatherWidget: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    ...Shadows.sm,
  },
  weatherText: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginLeft: Spacing.sm,
  },
  weatherDesc: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  searchSection: {
    marginBottom: Spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    ...Shadows.sm,
  },
  searchPlaceholder: {
    ...Typography.styles.body1,
    color: Colors.text.tertiary,
    flex: 1,
    marginLeft: Spacing.sm,
  },
  section: {
    marginTop: Spacing.lg,
    paddingHorizontal: Layout.screen.paddingHorizontal,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  primaryActionCard: {
    backgroundColor: Colors.accent + '10',
    borderWidth: 1,
    borderColor: Colors.accent + '30',
  },
  disabledActionCard: {
    opacity: 0.5,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  actionTitle: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  actionDescription: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 14,
  },
  disabledText: {
    color: Colors.text.tertiary,
  },
  appointmentCard: {
    padding: Spacing.lg,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  providerInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  providerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  providerDetails: {
    flex: 1,
  },
  providerName: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  providerSpecialty: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  appointmentActions: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.xs,
  },
  appointmentDetails: {
    marginBottom: Spacing.md,
  },
  appointmentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  appointmentText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
  },
  appointmentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  healthTipsContainer: {
    paddingRight: Spacing.md,
  },
  healthTipCard: {
    width: screenWidth * 0.7,
    marginRight: Spacing.md,
    padding: Spacing.md,
  },
  tipIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  tipTitle: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  tipDescription: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    lineHeight: 16,
  },
  activityCard: {
    padding: Spacing.md,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Spacing.sm,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
    marginRight: Spacing.sm,
    marginTop: 6,
  },
  activityContent: {
    flex: 1,
  },
  activityAction: {
    ...Typography.styles.body2,
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  activityTime: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
  },
  activityDivider: {
    height: 1,
    backgroundColor: Colors.gray[200],
    marginLeft: 20,
  },
  healthStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    padding: Spacing.md,
    alignItems: 'center',
    marginHorizontal: Spacing.xs,
  },
  statValue: {
    ...Typography.styles.h3,
    fontWeight: 'bold',
    color: Colors.primaryDark,
    marginVertical: Spacing.xs,
  },
  statLabel: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  loadingText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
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
  emptyText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    fontWeight: '600',
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  emptySubtext: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },

  // --- Styles for the new Vapi Widget FAB ---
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
    elevation: 8,
  },
});

export default PatientDashboardScreen;