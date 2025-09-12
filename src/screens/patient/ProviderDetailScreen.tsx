import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { PatientStackParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { useProvider } from '../../hooks/useSupabaseData';
import { Card, Button } from '../../components/common';

type Props = StackScreenProps<PatientStackParamList, 'ProviderDetail'>;

const ProviderDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { providerId } = route.params;
  const { data: provider, loading, error } = useProvider(providerId);

  if (loading) {
    return (
      <View style={styles.centeredContainer}>
        <ActivityIndicator size="large" color={Colors.accent} />
        <Text style={styles.loadingText}>Loading provider details...</Text>
      </View>
    );
  }

  if (error || !provider) {
    return (
      <View style={styles.centeredContainer}>
        <Ionicons name="alert-circle-outline" size={48} color={Colors.error} />
        <Text style={styles.errorText}>Could not load provider information.</Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  const averageRating = provider.reviews?.length
    ? provider.reviews.reduce((sum, r) => sum + r.rating, 0) / provider.reviews.length
    : 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons name="person-outline" size={48} color={Colors.accent} />
          </View>
          <Text style={styles.name}>{provider.profiles?.full_name}</Text>
          <Text style={styles.specialty}>{provider.specialization}</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color={Colors.warning} />
            <Text style={styles.ratingText}>
              {averageRating.toFixed(1)} ({provider.reviews?.length || 0} reviews)
            </Text>
          </View>
        </View>

        {/* Bio Card */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>About</Text>
          <Text style={styles.bioText}>{provider.bio || 'No biography available.'}</Text>
        </Card>

        {/* Practice Info Card */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Practice Information</Text>
          <View style={styles.infoRow}>
            <Ionicons name="business-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{provider.clinic_name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{provider.profiles?.address}, {provider.profiles?.city}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{provider.clinic_phone || 'Not available'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="cash-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>Consultation Fee: KES {provider.consultation_fee?.toLocaleString()}</Text>
          </View>
        </Card>

        {/* Reviews Card */}
        <Card style={styles.card}>
            <Text style={styles.cardTitle}>Patient Reviews</Text>
            {provider.reviews && provider.reviews.length > 0 ? (
                provider.reviews.slice(0, 3).map((review: any) => (
                    <View key={review.id} style={styles.reviewItem}>
                        <Text style={styles.reviewText}>"{review.review_text}"</Text>
                        <Text style={styles.reviewAuthor}>- {review.profiles?.full_name || 'Anonymous'}</Text>
                    </View>
                ))
            ) : (
                <Text style={styles.infoText}>No reviews yet.</Text>
            )}
        </Card>

      </ScrollView>
      <View style={styles.footer}>
        <Button
          title="Book Appointment"
          onPress={() => navigation.navigate('BookAppointment', { providerId: provider.id })}
          variant="primary"
          fullWidth
          size="large"
        />
      </View>
    </SafeAreaView>
  );
};

// Add styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centeredContainer: {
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
  errorText: {
    ...Typography.styles.h4,
    color: Colors.error,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  scrollContent: {
    padding: Layout.screen.paddingHorizontal,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  name: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
  },
  specialty: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  ratingText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginLeft: Spacing.xs,
  },
  card: {
    marginBottom: Spacing.lg,
  },
  cardTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.md,
  },
  bioText: {
    ...Typography.styles.body2,
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  infoText: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    marginLeft: Spacing.md,
    flex: 1,
  },
  reviewItem: {
    borderBottomWidth: 1,
    borderColor: Colors.gray[100],
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  reviewText: {
    ...Typography.styles.body2,
    fontStyle: 'italic',
    color: Colors.text.secondary,
  },
  reviewAuthor: {
    ...Typography.styles.caption,
    textAlign: 'right',
    marginTop: Spacing.xs,
    fontWeight: '600',
    color: Colors.primaryDark,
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

export default ProviderDetailScreen;