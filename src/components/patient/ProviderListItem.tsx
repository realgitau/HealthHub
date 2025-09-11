import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../common';
import { Colors, Typography, Spacing } from '../../constants/theme';
import Button from '../common/Button';

export interface Provider {
  id: string;
  name: string;
  specialty: string;
  address: string;
  distance: number;
  rating: number;
  reviewCount: number;
  isAvailable: boolean;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

interface ProviderListItemProps {
  provider: Provider;
  onPress: () => void;
  onBookPress: () => void; // New prop for the booking button
}

const ProviderListItem: React.FC<ProviderListItemProps> = ({ provider, onPress, onBookPress }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons name="person-outline" size={24} color={Colors.accent} />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.name}>{provider.name}</Text>
            <Text style={styles.specialty}>{provider.specialty}</Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color={Colors.warning} />
              <Text style={styles.rating}>{provider.rating.toFixed(1)}</Text>
              <Text style={styles.reviews}>({provider.reviewCount} reviews)</Text>
            </View>
          </View>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.detailItem}>
            <Ionicons name="location-outline" size={14} color={Colors.text.secondary} />
            <Text style={styles.detailText}>{provider.address} • {provider.distance}km away</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="calendar-outline" size={14} color={provider.isAvailable ? Colors.success : Colors.text.tertiary} />
            <Text style={[styles.detailText, { color: provider.isAvailable ? Colors.success : Colors.text.tertiary }]}>
              {provider.isAvailable ? 'Available Today' : 'No appointments today'}
            </Text>
          </View>
        </View>

        <View style={styles.actionsContainer}>
          <Button
            title="Book Now"
            onPress={onBookPress} // <-- This is the corrected line
            variant="primary"
            size="small"
            style={styles.bookButton}
            disabled={!provider.isAvailable}
          />
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  name: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
  },
  specialty: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginBottom: Spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    ...Typography.styles.body2,
    fontWeight: 'bold',
    color: Colors.warning,
    marginLeft: Spacing.xs,
  },
  reviews: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    marginLeft: Spacing.sm,
  },
  detailsContainer: {
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderColor: Colors.gray[100],
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  detailText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
  },
  actionsContainer: {
    marginTop: Spacing.md,
    alignItems: 'flex-end',
  },
  bookButton: {
    minWidth: 120,
  }
});

export default ProviderListItem;