import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../common';
import { Colors, Typography, Spacing } from '../../constants/theme';

export interface Patient {
  id: string;
  name: string;
  lastVisit: string;
  hasAlerts: boolean;
}

interface PatientListItemProps {
  patient: Patient;
  onPress: () => void;
}

const PatientListItem: React.FC<PatientListItemProps> = ({ patient, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Card style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons name="person-outline" size={24} color={Colors.accent} />
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.nameContainer}>
            <Text style={styles.name}>{patient.name}</Text>
            {patient.hasAlerts && (
              <Ionicons name="alert-circle" size={18} color={Colors.warning} style={styles.alertIcon} />
            )}
          </View>
          <Text style={styles.lastVisit}>
            Last Visit: {new Date(patient.lastVisit).toLocaleDateString('en-KE')}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color={Colors.gray[400]} />
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  infoContainer: {
    flex: 1,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  alertIcon: {
    marginLeft: Spacing.sm,
  },
  lastVisit: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginTop: 2,
  },
});

export default PatientListItem;