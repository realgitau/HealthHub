import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../common';
import { Colors, Typography, Spacing } from '../../constants/theme';
import Button from '../common/Button';

interface Appointment {
  id: string;
  provider: {
    name: string;
    specialty: string;
    avatar?: string;
  };
  date: string;
  time: string;
  type: string;
  status: 'confirmed' | 'completed' | 'cancelled';
}

interface AppointmentCardProps {
  appointment: Appointment;
  isUpcoming: boolean;
}

const getStatusStyles = (status: 'confirmed' | 'completed' | 'cancelled') => {
  switch (status) {
    case 'confirmed':
      return { indicator: Colors.success, text: Colors.success, label: 'Confirmed' };
    case 'completed':
      return { indicator: Colors.primaryDark, text: Colors.text.secondary, label: 'Completed' };
    case 'cancelled':
      return { indicator: Colors.error, text: Colors.error, label: 'Cancelled' };
    default:
      return { indicator: Colors.gray[400], text: Colors.text.tertiary, label: 'Unknown' };
  }
};

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, isUpcoming }) => {
  const status = getStatusStyles(appointment.status);

  return (
    <Card style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.providerInfo}>
          <View style={styles.avatar}>
            <Ionicons name="person-outline" size={24} color={Colors.accent} />
          </View>
          <View>
            <Text style={styles.providerName}>{appointment.provider.name}</Text>
            <Text style={styles.providerSpecialty}>{appointment.provider.specialty}</Text>
          </View>
        </View>
        <View style={styles.statusContainer}>
          <View style={[styles.statusIndicator, { backgroundColor: status.indicator }]} />
          <Text style={[styles.statusText, { color: status.text }]}>{status.label}</Text>
        </View>
      </View>

      {/* Details */}
      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Ionicons name="calendar-outline" size={16} color={Colors.text.secondary} />
          <Text style={styles.detailText}>{new Date(appointment.date).toDateString()}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="time-outline" size={16} color={Colors.text.secondary} />
          <Text style={styles.detailText}>{appointment.time}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="medical-outline" size={16} color={Colors.text.secondary} />
          <Text style={styles.detailText}>{appointment.type}</Text>
        </View>
      </View>
      
      {/* Actions */}
      <View style={styles.actionsContainer}>
        {isUpcoming ? (
          <>
            <Button
              title="Reschedule"
              onPress={() => Alert.alert('Reschedule', `Reschedule appointment with ${appointment.provider.name}`)}
              variant="outline"
              size="small"
              style={styles.actionButton}
            />
            <Button
              title="Cancel"
              onPress={() => Alert.alert('Cancel', `Are you sure you want to cancel?`, [{text: 'No'}, {text: 'Yes, Cancel', style: 'destructive'}])}
              variant="ghost"
              size="small"
              style={styles.actionButton}
            />
          </>
        ) : (
          <>
            <Button
              title="Book Again"
              onPress={() => Alert.alert('Book Again', `Start a new booking with ${appointment.provider.name}`)}
              variant="primary"
              size="small"
              style={styles.actionButton}
            />
             {appointment.status === 'completed' && (
                <Button
                    title="Leave a Review"
                    onPress={() => Alert.alert('Review', `Leave a review for ${appointment.provider.name}`)}
                    variant="ghost"
                    size="small"
                    style={styles.actionButton}
                />
             )}
          </>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  providerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  providerName: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  providerSpecialty: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.xs,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.xs,
  },
  statusText: {
    ...Typography.styles.caption,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  detailsContainer: {
    marginBottom: Spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.gray[100],
    paddingVertical: Spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  detailText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: Spacing.sm,
  }
});

export default AppointmentCard;