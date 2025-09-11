import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { ProviderTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { Card, Button } from '../../components/common';
import StatCard from '../../components/provider/StatCard';
import ChartPlaceholder from '../../components/provider/ChartPlaceholder';

// Mock Data
const mockAnalyticsData = {
  week: {
    revenue: { total: 45200, change: 15 },
    appointments: { total: 28, change: 5, cancellationRate: 10 },
    patients: { new: 7, returning: 21, change: 8 },
    rating: { average: 4.8, change: 1 },
    revenueTrend: [30, 50, 40, 60, 80, 70, 90]
  },
  month: {
    revenue: { total: 285000, change: 12 },
    appointments: { total: 112, change: -2, cancellationRate: 8 },
    patients: { new: 25, returning: 87, change: 4 },
    rating: { average: 4.8, change: 0 },
    revenueTrend: [50, 60, 40, 70, 65, 80, 90, 85, 95, 100, 90, 110]
  },
  year: {
    revenue: { total: 3400000, change: 25 },
    appointments: { total: 1344, change: 18, cancellationRate: 9 },
    patients: { new: 300, returning: 1044, change: 22 },
    rating: { average: 4.7, change: -1 },
    revenueTrend: [60, 50, 70, 80, 60, 90, 100, 95, 110, 105, 120, 115]
  }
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
  const [activePeriod, setActivePeriod] = useState<TimePeriod>('month');
  const data = mockAnalyticsData[activePeriod];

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
  }
});

export default AnalyticsScreen;