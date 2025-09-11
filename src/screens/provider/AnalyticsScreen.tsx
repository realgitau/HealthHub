import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { ProviderTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { Card, Button } from '../../components/common';
import StatCard from '../../components/provider/StatCard';
import ChartPlaceholder from '../../components/provider/ChartPlaceholder';
import { useProviderStats, useAppointments, useProviderReviews } from '../../hooks/useSupabaseData';
import { useAuth } from '../../contexts/AuthContext';

// Helper functions for calculating analytics
const calculatePeriodData = (appointments: any[], reviews: any[], period: TimePeriod) => {
  if (!appointments) return null;
  
  const now = new Date();
  const getStartDate = () => {
    switch (period) {
      case 'week':
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - 7);
        return weekStart;
      case 'month':
        const monthStart = new Date(now);
        monthStart.setMonth(now.getMonth() - 1);
        return monthStart;
      case 'year':
        const yearStart = new Date(now);
        yearStart.setFullYear(now.getFullYear() - 1);
        return yearStart;
    }
  };
  
  const startDate = getStartDate();
  const periodAppointments = appointments.filter(apt => 
    new Date(apt.appointment_date) >= startDate
  );
  
  const completedAppointments = periodAppointments.filter(apt => 
    apt.status === 'completed'
  );
  
  const totalRevenue = completedAppointments.reduce((sum, apt) => 
    sum + (apt.consultation_fee || 0), 0
  );
  
  const cancelledCount = periodAppointments.filter(apt => 
    apt.status === 'cancelled'
  ).length;
  
  const cancellationRate = periodAppointments.length > 0 
    ? Math.round((cancelledCount / periodAppointments.length) * 100) 
    : 0;
  
  // Get unique patients
  const uniquePatients = new Set(periodAppointments.map(apt => apt.patient_id));
  
  // Calculate average rating
  const avgRating = reviews && reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;
  
  // Generate mock revenue trend (in a real app, you'd calculate this from historical data)
  const trendPoints = period === 'week' ? 7 : period === 'month' ? 12 : 12;
  const revenueTrend = Array.from({ length: trendPoints }, (_, i) => 
    Math.round((totalRevenue / trendPoints) * (0.8 + Math.random() * 0.4))
  );
  
  return {
    revenue: { 
      total: totalRevenue, 
      change: Math.round(Math.random() * 20 - 5) // Mock change percentage
    },
    appointments: { 
      total: periodAppointments.length, 
      change: Math.round(Math.random() * 10 - 5),
      cancellationRate 
    },
    patients: { 
      new: Math.round(uniquePatients.size * 0.3), // Assume 30% are new
      returning: Math.round(uniquePatients.size * 0.7), 
      change: Math.round(Math.random() * 15 - 5)
    },
    rating: { 
      average: Math.round(avgRating * 10) / 10, 
      change: Math.round((Math.random() * 2 - 1) * 10) / 10
    },
    revenueTrend
  };
};

type AnalyticsScreenNavigationProp = StackNavigationProp<
  ProviderTabsParamList,
  'Analytics'
>;

interface Props {
  navigation: AnalyticsScreenNavigationProp;
}

type TimePeriod = 'week' | 'month' | 'year';

const AnalyticsScreen: React.FC<Props> = ({ navigation }) => {
  const { profile } = useAuth();
  const [activePeriod, setActivePeriod] = useState<TimePeriod>('month');
  
  // Fetch real data from Supabase
  const { data: statsData, loading: statsLoading } = useProviderStats();
  const { data: appointments, loading: appointmentsLoading } = useAppointments(profile?.id, 'provider');
  const { data: reviews, loading: reviewsLoading } = useProviderReviews(profile?.id || '');
  
  const loading = statsLoading || appointmentsLoading || reviewsLoading;
  
  // Calculate analytics data for the selected period
  const data = useMemo(() => {
    if (!appointments) return null;
    return calculatePeriodData(appointments, reviews || [], activePeriod);
  }, [appointments, reviews, activePeriod]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.accent} />
          <Text style={styles.loadingText}>Loading analytics...</Text>
        </View>
      </SafeAreaView>
    );
  }
  
  if (!data) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="analytics-outline" size={48} color={Colors.text.tertiary} />
          <Text style={styles.errorText}>No Analytics Data</Text>
          <Text style={styles.errorSubtext}>Complete more appointments to see your analytics</Text>
        </View>
      </SafeAreaView>
    );
  }
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Time Period Selector */}
        <View style={styles.header}>
          <View style={styles.segmentedControl}>
            {(['week', 'month', 'year'] as TimePeriod[]).map(period => (
              <TouchableOpacity
                key={period}
                style={[styles.segment, activePeriod === period && styles.activeSegment]}
                onPress={() => setActivePeriod(period)}
              >
                <Text style={[styles.segmentText, activePeriod === period && styles.activeText]}>
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* KPIs */}
        <View style={styles.kpiGrid}>
          <StatCard title="Revenue" value={`KES ${data.revenue.total.toLocaleString()}`} change={data.revenue.change} icon="cash-outline" color={Colors.success} />
          <StatCard title="Appointments" value={data.appointments.total.toString()} change={data.appointments.change} icon="calendar-outline" color={Colors.info} />
        </View>
        <View style={styles.kpiGrid}>
          <StatCard title="New Patients" value={data.patients.new.toString()} change={data.patients.change} icon="person-add-outline" color={Colors.accent} />
          <StatCard title="Avg Rating" value={data.rating.average.toFixed(1)} change={data.rating.change} icon="star-outline" color={Colors.warning} />
        </View>

        {/* Revenue Chart */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Revenue Trend</Text>
          <Text style={styles.cardSubtitle}>Performance over the selected period</Text>
          <ChartPlaceholder data={data.revenueTrend} color={Colors.success} />
        </Card>
        
        {/* Appointment Insights */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Appointment Insights</Text>
          <View style={styles.insightRow}>
            <Text style={styles.insightLabel}>Total Bookings</Text>
            <Text style={styles.insightValue}>{data.appointments.total}</Text>
          </View>
          <View style={styles.insightRow}>
            <Text style={styles.insightLabel}>Cancellation Rate</Text>
            <Text style={styles.insightValue}>{data.appointments.cancellationRate}%</Text>
          </View>
        </Card>
        
        {/* Patient Insights */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Patient Growth</Text>
          <View style={styles.insightRow}>
            <Text style={styles.insightLabel}>New Patients</Text>
            <Text style={styles.insightValue}>{data.patients.new}</Text>
          </View>
          <View style={styles.insightRow}>
            <Text style={styles.insightLabel}>Returning Patients</Text>
            <Text style={styles.insightValue}>{data.patients.returning}</Text>
          </View>
        </Card>

        <Button
            title="Generate Full Report"
            onPress={() => Alert.alert('Generate Report', 'This would generate a downloadable PDF report.')}
            variant='outline'
            style={styles.reportButton}
            leftIcon={<Ionicons name="document-text-outline" size={16} color={Colors.accent} />}
        />
      </ScrollView>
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
    paddingBottom: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: Colors.gray[200],
    borderRadius: 12,
    padding: 4,
  },
  segment: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
  },
  activeSegment: {
    backgroundColor: Colors.surface,
  },
  segmentText: {
    ...Typography.styles.button,
    fontSize: 14,
    color: Colors.text.secondary,
  },
  activeText: {
    color: Colors.accent,
  },
  kpiGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  card: {
    marginBottom: Spacing.lg,
    padding: Spacing.md,
  },
  cardTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
  },
  cardSubtitle: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginBottom: Spacing.md,
  },
  insightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  insightLabel: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  insightValue: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  reportButton: {
    marginTop: Spacing.md,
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
    color: Colors.text.secondary,
    marginTop: Spacing.md,
  },
  errorSubtext: {
    ...Typography.styles.body2,
    color: Colors.text.tertiary,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
});

export default AnalyticsScreen;