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

import { ProviderTabsParamList, ProviderStackParamList } from '../../types'; // Import ProviderStackParamList
import { Colors, Typography, Spacing, Layout, Shadows } from '../../constants/theme';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useProviderStats, useUpcomingAppointments, useNotifications } from '../../hooks/useSupabaseData';

// Correctly type the navigation prop to include stack navigator methods like .navigate()
type ProviderDashboardScreenNavigationProp = StackNavigationProp<
  ProviderStackParamList,
  'ProviderTabs'
>;

interface Props {
  navigation: ProviderDashboardScreenNavigationProp;
}

const { width: screenWidth } = Dimensions.get('window');

const ProviderDashboardScreen: React.FC<Props> = ({ navigation }) => {
  const { profile } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [hasKeDomain, setHasKeDomain] = useState(false);

  // Fetch live data from Supabase
  const { data: statsData, loading: statsLoading } = useProviderStats();
  const { data: upcomingAppointments, loading: appointmentsLoading } = useUpcomingAppointments();
  const { data: notifications } = useNotifications();

  // Calculate today's appointments
  const todayAppointments = upcomingAppointments?.filter(apt => {
    const today = new Date().toISOString().split('T')[0];
    return apt.appointment_date === today;
  }) || [];

  const kpiData = [
    {
      title: "Today's Appointments",
      value: todayAppointments.length.toString(),
      change: '+2',
      changeType: 'positive',
      icon: 'calendar-outline',
      color: Colors.info,
    },
    {
      title: 'Total Appointments',
      value: statsData?.appointments?.total?.toString() || '0',
      change: '+5',
      changeType: 'positive',
      icon: 'person-add-outline',
      color: Colors.success,
    },
    {
      title: 'Revenue (This Month)',
      value: `KES ${Math.round((statsData?.revenue?.thisMonth || 0) / 1000)}K`,
      change: '+12%',
      changeType: 'positive',
      icon: 'trending-up-outline',
      color: Colors.accent,
    },
    {
      title: 'Average Rating',
      value: statsData?.rating?.average?.toString() || '0.0',
      change: '★',
      changeType: 'neutral',
      icon: 'star-outline',
      color: Colors.warning,
    },
  ];

  const quickActions = [
    {
      title: 'View Schedule',
      description: 'Check today\'s appointments',
      icon: 'calendar',
      color: Colors.info,
      onPress: () => navigation.navigate('Appointments'),
      isPrimary: true,
    },
    {
      title: 'Add Availability',
      description: 'Set your working hours',
      icon: 'time',
      color: Colors.success,
      onPress: () => Alert.alert('Availability', 'Add availability slots'),
    },
    {
      title: 'Patient Messages',
      description: `${notifications?.filter(n => !n.is_read)?.length || 0} unread messages`,
      icon: 'chatbubbles',
      color: Colors.accent,
      onPress: () => navigation.navigate('Messages'), // <-- CORRECTED LINE
      hasNotification: (notifications?.filter(n => !n.is_read)?.length || 0) > 0,
    },
    {
      title: hasKeDomain ? 'Manage .ke Domain' : 'Get .ke Domain',
      description: hasKeDomain ? 'Manage your website' : 'Boost your online presence',
      icon: 'globe',
      color: hasKeDomain ? Colors.success : Colors.warning,
      onPress: () => navigation.navigate('DomainRegistration'),
      isSpecial: !hasKeDomain,
    },
  ];

  // Format today's appointments
  const todaySchedule = todayAppointments?.map(appointment => ({
    id: appointment.id,
    time: appointment.appointment_time,
    patient: appointment.patient?.full_name || 'Patient',
    type: appointment.reason_for_visit || 'Consultation',
    status: appointment.status,
    duration: `${appointment.duration_minutes || 30} min`,
  })) || [];

  // Format notifications as activity
  const recentActivity = notifications?.slice(0, 4)?.map(notification => ({
    id: notification.id,
    action: notification.message,
    time: new Date(notification.created_at).toLocaleString(),
    type: notification.type.includes('appointment') ? 'appointment' : 'system',
  })) || [
    { id: '1', action: 'Welcome to your provider dashboard!', time: 'Today', type: 'system' },
    { id: '2', action: 'Complete your profile to attract more patients', time: 'Today', type: 'profile' },
  ];

  const growthInsights = [
    {
      title: 'Patient Growth',
      value: '+25%',
      description: 'vs last month',
      trend: 'up',
    },
    {
      title: 'Booking Rate',
      value: '78%',
      description: 'profile to booking',
      trend: 'up',
    },
    {
      title: 'Peak Hours',
      value: '2-4 PM',
      description: 'busiest time',
      trend: 'neutral',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return Colors.success;
      case 'pending': return Colors.warning;
      case 'cancelled': return Colors.error;
      default: return Colors.text.secondary;
    }
  };

  const formatTime = (time: Date) => {
    return time.toLocaleString('en-KE', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <LinearGradient
          colors={[Colors.primaryLight, Colors.background]}
          style={styles.headerGradient}
        >
          <View style={styles.header}>
            <View style={styles.welcomeSection}>
              <Text style={styles.welcomeText}>
                Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, {profile?.full_name || 'Doctor'}
              </Text>
              <Text style={styles.dateText}>{formatTime(currentTime)}</Text>
            </View>
            
            {!hasKeDomain && (
              <TouchableOpacity
                style={styles.domainPrompt}
                onPress={() => navigation.navigate('DomainRegistration')}
              >
                <View style={styles.domainIcon}>
                  <Ionicons name="globe" size={20} color={Colors.warning} />
                </View>
                <View style={styles.domainText}>
                  <Text style={styles.domainTitle}>Get Your .ke Domain</Text>
                  <Text style={styles.domainSubtitle}>Boost your professional presence online</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.text.secondary} />
              </TouchableOpacity>
            )}
          </View>
        </LinearGradient>

        {/* KPI Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Overview</Text>
          {statsLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.accent} />
              <Text style={styles.loadingText}>Loading statistics...</Text>
            </View>
          ) : (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.kpiContainer}
            >
              {kpiData.map((kpi, index) => (
                <Card key={index} style={styles.kpiCard} shadow="md">
                  <View style={styles.kpiHeader}>
                    <View style={[styles.kpiIconContainer, { backgroundColor: kpi.color + '20' }]}>
                      <Ionicons name={kpi.icon as any} size={20} color={kpi.color} />
                    </View>
                    <View style={[
                      styles.changeIndicator,
                      { backgroundColor: kpi.changeType === 'positive' ? Colors.success + '20' : Colors.text.tertiary + '20' }
                    ]}>
                      <Text style={[
                        styles.changeText,
                        { color: kpi.changeType === 'positive' ? Colors.success : Colors.text.tertiary }
                      ]}>
                        {kpi.change}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.kpiValue}>{kpi.value}</Text>
                  <Text style={styles.kpiTitle}>{kpi.title}</Text>
                </Card>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.quickActionCard,
                  action.isPrimary && styles.primaryActionCard,
                  action.isSpecial && styles.specialActionCard,
                ]}
                onPress={action.onPress}
                activeOpacity={0.7}
              >
                <View style={styles.actionHeader}>
                  <View style={[
                    styles.actionIconContainer,
                    { backgroundColor: action.color + '20' }
                  ]}>
                    <Ionicons name={action.icon as any} size={24} color={action.color} />
                  </View>
                  {action.hasNotification && (
                    <View style={styles.notificationBadge}>
                      <Text style={styles.notificationText}>
                        {notifications?.filter(n => !n.is_read)?.length || 0}
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionDescription}>{action.description}</Text>
                {action.isSpecial && (
                  <View style={styles.specialBadge}>
                    <Text style={styles.specialBadgeText}>RECOMMENDED</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Schedule */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Schedule</Text>
            <Button
              title="View All"
              onPress={() => navigation.navigate('Appointments')}
              variant="ghost"
              size="small"
            />
          </View>
          
          {appointmentsLoading ? (
            <Card style={styles.scheduleCard}>
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={Colors.accent} />
                <Text style={styles.loadingText}>Loading schedule...</Text>
              </View>
            </Card>
          ) : todaySchedule.length > 0 ? (
            <Card style={styles.scheduleCard}>
              {todaySchedule.map((appointment, index) => (
                <View key={appointment.id}>
                  <TouchableOpacity style={styles.appointmentItem}>
                    <View style={styles.appointmentTime}>
                      <Text style={styles.timeText}>{appointment.time}</Text>
                      <Text style={styles.durationText}>{appointment.duration}</Text>
                    </View>
                    <View style={styles.appointmentDetails}>
                      <Text style={styles.patientName}>{appointment.patient}</Text>
                      <Text style={styles.appointmentType}>{appointment.type}</Text>
                    </View>
                    <View style={styles.appointmentStatus}>
                      <View style={[
                        styles.statusIndicator,
                        { backgroundColor: getStatusColor(appointment.status) }
                      ]} />
                      <Text style={[
                        styles.statusText,
                        { color: getStatusColor(appointment.status) }
                      ]}>
                        {appointment.status}
                      </Text>
                    </View>
                    <TouchableOpacity style={styles.appointmentAction}>
                      <Ionicons name="chevron-forward" size={16} color={Colors.text.tertiary} />
                    </TouchableOpacity>
                  </TouchableOpacity>
                  {index < todaySchedule.length - 1 && <View style={styles.appointmentDivider} />}
                </View>
              ))}
            </Card>
          ) : (
            <Card style={styles.scheduleCard}>
              <View style={styles.emptyScheduleContainer}>
                <Ionicons name="calendar-outline" size={48} color={Colors.text.tertiary} />
                <Text style={styles.emptyScheduleText}>No appointments today</Text>
                <Text style={styles.emptyScheduleSubtext}>Enjoy your free day!</Text>
              </View>
            </Card>
          )}
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity>
              <Ionicons name="refresh" size={20} color={Colors.accent} />
            </TouchableOpacity>
          </View>
          
          <Card style={styles.activityCard}>
            {recentActivity.map((activity, index) => (
              <View key={activity.id}>
                <View style={styles.activityItem}>
                  <View style={styles.activityIcon}>
                    <Ionicons 
                      name={
                        activity.type === 'appointment' ? 'calendar' :
                        activity.type === 'payment' ? 'card' :
                        activity.type === 'review' ? 'star' : 'eye'
                      } 
                      size={16} 
                      color={Colors.accent} 
                    />
                  </View>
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

        {/* Growth Insights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Practice Insights</Text>
          <View style={styles.insightsGrid}>
            {growthInsights.map((insight, index) => (
              <Card key={index} style={styles.insightCard}>
                <View style={styles.insightHeader}>
                  <Text style={styles.insightValue}>{insight.value}</Text>
                  <Ionicons 
                    name={insight.trend === 'up' ? 'trending-up' : 'remove'} 
                    size={16} 
                    color={insight.trend === 'up' ? Colors.success : Colors.text.secondary} 
                  />
                </View>
                <Text style={styles.insightTitle}>{insight.title}</Text>
                <Text style={styles.insightDescription}>{insight.description}</Text>
              </Card>
            ))}
          </View>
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
  welcomeSection: {
    marginBottom: Spacing.lg,
  },
  welcomeText: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  dateText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  domainPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning + '10',
    borderRadius: 12,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.warning + '30',
  },
  domainIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.warning + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  domainText: {
    flex: 1,
  },
  domainTitle: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  domainSubtitle: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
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
  kpiContainer: {
    paddingRight: Spacing.md,
  },
  kpiCard: {
    width: screenWidth * 0.4,
    marginRight: Spacing.md,
    padding: Spacing.md,
  },
  kpiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  kpiIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeIndicator: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: 8,
  },
  changeText: {
    ...Typography.styles.caption,
    fontWeight: '600',
  },
  kpiValue: {
    ...Typography.styles.h3,
    fontWeight: 'bold',
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  kpiTitle: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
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
    ...Shadows.sm,
  },
  primaryActionCard: {
    backgroundColor: Colors.info + '10',
    borderWidth: 1,
    borderColor: Colors.info + '30',
  },
  specialActionCard: {
    backgroundColor: Colors.warning + '05',
    borderWidth: 1,
    borderColor: Colors.warning + '30',
  },
  actionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationText: {
    ...Typography.styles.caption,
    color: Colors.text.inverse,
    fontWeight: 'bold',
    fontSize: 10,
  },
  actionTitle: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  actionDescription: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    lineHeight: 14,
  },
  specialBadge: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    backgroundColor: Colors.warning,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  specialBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.text.inverse,
  },
  scheduleCard: {
    padding: Spacing.md,
  },
  appointmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  appointmentTime: {
    width: 80,
    marginRight: Spacing.sm,
  },
  timeText: {
    ...Typography.styles.body2,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  durationText: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
  },
  appointmentDetails: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  patientName: {
    ...Typography.styles.body2,
    fontWeight: '500',
    color: Colors.primaryDark,
    marginBottom: 2,
  },
  appointmentType: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  appointmentStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.xs,
  },
  statusText: {
    ...Typography.styles.caption,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  appointmentAction: {
    padding: Spacing.xs,
  },
  appointmentDivider: {
    height: 1,
    backgroundColor: Colors.gray[200],
    marginLeft: 88,
  },
  activityCard: {
    padding: Spacing.md,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Spacing.sm,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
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
    marginLeft: 44,
  },
  insightsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  insightCard: {
    flex: 1,
    padding: Spacing.md,
    marginHorizontal: Spacing.xs,
  },
  insightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  insightValue: {
    ...Typography.styles.h4,
    fontWeight: 'bold',
    color: Colors.accent,
  },
  insightTitle: {
    ...Typography.styles.body2,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  insightDescription: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  loadingText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
  },
  emptyScheduleContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  emptyScheduleText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    fontWeight: '600',
    marginTop: Spacing.sm,
  },
  emptyScheduleSubtext: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    marginTop: Spacing.xs,
  },
});

export default ProviderDashboardScreen;
