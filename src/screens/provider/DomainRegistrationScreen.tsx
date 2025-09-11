import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { ProviderStackParamList, DomainSearchResult } from '../../types';
import { Colors, Typography, Spacing, Layout, Shadows } from '../../constants/theme';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

type DomainRegistrationScreenNavigationProp = StackNavigationProp<
  ProviderStackParamList,
  'DomainRegistration'
>;

interface Props {
  navigation: DomainRegistrationScreenNavigationProp;
}

const { width: screenWidth } = Dimensions.get('window');

const DomainRegistrationScreen: React.FC<Props> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<DomainSearchResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'professional' | 'premium'>('professional');

  const domainSuggestions = [
    'drmbuguaclinic.ke',
    'nairobihealthcare.ke',
    'mbugualmedical.ke',
    'healthcarekenya.ke',
  ];

  const pricingPlans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 'KES 2,500',
      period: '/year',
      features: [
        '.ke Domain Registration',
        'DNS Management',
        'Email Forwarding (5)',
        'Basic Support',
      ],
      recommended: false,
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 'KES 4,500',
      period: '/year',
      features: [
        '.ke Domain Registration',
        'Professional Website Builder',
        'Business Email (10)',
        'SSL Certificate',
        'SEO Optimization',
        'Priority Support',
      ],
      recommended: true,
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 'KES 7,500',
      period: '/year',
      features: [
        '.ke Domain Registration',
        'Premium Website Templates',
        'Unlimited Business Email',
        'Advanced Analytics',
        'Booking System Integration',
        'Patient Portal',
        '24/7 Support',
      ],
      recommended: false,
    },
  ];

  const benefits = [
    {
      icon: 'shield-checkmark',
      title: 'Trusted .ke Extension',
      description: 'Build credibility with patients using Kenya\'s official domain',
      color: Colors.success,
    },
    {
      icon: 'search',
      title: 'Better Discoverability',
      description: 'Improve your online visibility and local search rankings',
      color: Colors.info,
    },
    {
      icon: 'business',
      title: 'Professional Presence',
      description: 'Stand out with a professional web presence',
      color: Colors.accent,
    },
    {
      icon: 'analytics',
      title: 'Practice Growth',
      description: 'Track and analyze your online performance',
      color: Colors.warning,
    },
  ];

  const handleDomainSearch = async () => {
    if (!searchQuery.trim()) {
      Alert.alert('Error', 'Please enter a domain name to search');
      return;
    }

    setIsSearching(true);
    setHasSearched(false);

    // Simulate API call
    setTimeout(() => {
      const mockResults: DomainSearchResult[] = [
        {
          domain: `${searchQuery}.ke`,
          available: true,
          price: 2500,
          premium: false,
        },
        {
          domain: `${searchQuery}clinic.ke`,
          available: true,
          price: 2500,
          premium: false,
        },
        {
          domain: `${searchQuery}health.ke`,
          available: false,
          price: 0,
          premium: false,
        },
        {
          domain: `dr${searchQuery}.ke`,
          available: true,
          price: 4500,
          premium: true,
        },
      ];

      setSearchResults(mockResults);
      setIsSearching(false);
      setHasSearched(true);
    }, 1500);
  };

  const handleDomainSelect = (domain: string) => {
    Alert.alert(
      'Domain Selected',
      `You selected ${domain}. Proceed to registration?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Continue', 
          onPress: () => handleDomainRegistration(domain),
        },
      ]
    );
  };

  const handleDomainRegistration = (domain: string) => {
    const selectedPlanData = pricingPlans.find(p => p.id === selectedPlan);
    Alert.alert(
      'Registration Started',
      `Domain: ${domain}\nPlan: ${selectedPlanData?.name}\nPrice: ${selectedPlanData?.price}\n\nIn a real app, this would integrate with .ke domain registrars and payment processing.`,
      [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]
    );
  };

  const handleSuggestionSelect = (suggestion: string) => {
    setSearchQuery(suggestion.replace('.ke', ''));
    handleDomainSearch();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <LinearGradient
          colors={[Colors.primaryLight, Colors.background]}
          style={styles.headerGradient}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Register Your .ke Domain</Text>
            <Text style={styles.headerSubtitle}>
              Establish your professional online presence with a trusted Kenyan domain
            </Text>
          </View>
        </LinearGradient>

        {/* Domain Search */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Find Your Perfect Domain</Text>
          
          <Card style={styles.searchCard}>
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Enter your practice name"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <Text style={styles.domainExtension}>.ke</Text>
            </View>
            
            <Button
              title={isSearching ? "Searching..." : "Search Domain"}
              onPress={handleDomainSearch}
              variant="primary"
              fullWidth
              loading={isSearching}
              style={styles.searchButton}
            />
          </Card>

          {/* Domain Suggestions */}
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>Popular Healthcare Domains:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {domainSuggestions.map((suggestion, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionChip}
                  onPress={() => handleSuggestionSelect(suggestion)}
                >
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* Search Results */}
        {hasSearched && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Search Results</Text>
            {searchResults.map((result, index) => (
              <Card key={index} style={styles.resultCard}>
                <View style={styles.resultHeader}>
                  <View style={styles.domainInfo}>
                    <Text style={styles.domainName}>{result.domain}</Text>
                    {result.premium && (
                      <View style={styles.premiumBadge}>
                        <Text style={styles.premiumText}>PREMIUM</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.resultStatus}>
                    {result.available ? (
                      <>
                        <Text style={styles.priceText}>KES {result.price.toLocaleString()}/year</Text>
                        <Button
                          title="Select"
                          onPress={() => handleDomainSelect(result.domain)}
                          variant="primary"
                          size="small"
                        />
                      </>
                    ) : (
                      <Text style={styles.unavailableText}>Unavailable</Text>
                    )}
                  </View>
                </View>
              </Card>
            ))}
          </View>
        )}

        {/* Pricing Plans */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Your Plan</Text>
          <Text style={styles.sectionSubtitle}>
            Select the package that best fits your practice needs
          </Text>

          {pricingPlans.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[
                styles.planCard,
                selectedPlan === plan.id && styles.selectedPlanCard,
                plan.recommended && styles.recommendedPlan,
              ]}
              onPress={() => setSelectedPlan(plan.id as any)}
            >
              {plan.recommended && (
                <View style={styles.recommendedBadge}>
                  <Text style={styles.recommendedText}>MOST POPULAR</Text>
                </View>
              )}
              
              <View style={styles.planHeader}>
                <View style={styles.planInfo}>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <View style={styles.priceContainer}>
                    <Text style={styles.planPrice}>{plan.price}</Text>
                    <Text style={styles.planPeriod}>{plan.period}</Text>
                  </View>
                </View>
                <View style={[
                  styles.radioButton,
                  selectedPlan === plan.id && styles.selectedRadio,
                ]}>
                  {selectedPlan === plan.id && (
                    <View style={styles.radioInner} />
                  )}
                </View>
              </View>

              <View style={styles.planFeatures}>
                {plan.features.map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Benefits */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose .ke Domain?</Text>
          
          <View style={styles.benefitsGrid}>
            {benefits.map((benefit, index) => (
              <Card key={index} style={styles.benefitCard}>
                <View style={[
                  styles.benefitIconContainer,
                  { backgroundColor: benefit.color + '20' }
                ]}>
                  <Ionicons name={benefit.icon as any} size={24} color={benefit.color} />
                </View>
                <Text style={styles.benefitTitle}>{benefit.title}</Text>
                <Text style={styles.benefitDescription}>{benefit.description}</Text>
              </Card>
            ))}
          </View>
        </View>

        {/* Success Stories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Success Stories</Text>
          
          <Card style={styles.testimonialCard}>
            <View style={styles.testimonialHeader}>
              <View style={styles.testimonialAvatar}>
                <Ionicons name="person" size={24} color={Colors.accent} />
              </View>
              <View style={styles.testimonialInfo}>
                <Text style={styles.testimonialName}>Dr. Sarah Mwangi</Text>
                <Text style={styles.testimonialTitle}>Pediatrician, Nairobi</Text>
              </View>
            </View>
            <Text style={styles.testimonialText}>
              "Getting my .ke domain through HealthHub was seamless. My patient bookings increased by 40% after launching my professional website!"
            </Text>
          </Card>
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
  headerTitle: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
    marginBottom: Spacing.sm,
  },
  headerSubtitle: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    lineHeight: 24,
  },
  section: {
    marginTop: Spacing.lg,
    paddingHorizontal: Layout.screen.paddingHorizontal,
  },
  sectionTitle: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.sm,
  },
  sectionSubtitle: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginBottom: Spacing.md,
    lineHeight: 20,
  },
  searchCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray[100],
    borderRadius: 12,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  searchInput: {
    flex: 1,
    ...Typography.styles.body1,
    paddingVertical: Spacing.md,
    color: Colors.primaryDark,
  },
  domainExtension: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.accent,
  },
  searchButton: {
    marginTop: Spacing.sm,
  },
  suggestionsContainer: {
    marginBottom: Spacing.md,
  },
  suggestionsTitle: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginBottom: Spacing.sm,
  },
  suggestionChip: {
    backgroundColor: Colors.accent + '10',
    borderRadius: 20,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.accent + '30',
  },
  suggestionText: {
    ...Typography.styles.caption,
    color: Colors.accent,
    fontWeight: '500',
  },
  resultCard: {
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  domainInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  domainName: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginRight: Spacing.sm,
  },
  premiumBadge: {
    backgroundColor: Colors.warning,
    borderRadius: 4,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
  },
  premiumText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.text.inverse,
  },
  resultStatus: {
    alignItems: 'flex-end',
  },
  priceText: {
    ...Typography.styles.body2,
    fontWeight: '600',
    color: Colors.success,
    marginBottom: Spacing.xs,
  },
  unavailableText: {
    ...Typography.styles.body2,
    color: Colors.error,
  },
  planCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.gray[200],
    ...Shadows.sm,
  },
  selectedPlanCard: {
    borderColor: Colors.accent,
    backgroundColor: Colors.accent + '05',
  },
  recommendedPlan: {
    borderColor: Colors.warning,
    backgroundColor: Colors.warning + '05',
  },
  recommendedBadge: {
    position: 'absolute',
    top: -8,
    right: Spacing.md,
    backgroundColor: Colors.warning,
    borderRadius: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    zIndex: 1,
  },
  recommendedText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.text.inverse,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    ...Typography.styles.h4,
    color: Colors.primaryDark,
    marginBottom: Spacing.xs,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  planPrice: {
    ...Typography.styles.h3,
    fontWeight: 'bold',
    color: Colors.accent,
  },
  planPeriod: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginLeft: Spacing.xs,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.gray[300],
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadio: {
    borderColor: Colors.accent,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.accent,
  },
  planFeatures: {
    marginTop: Spacing.sm,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  featureText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  benefitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  benefitCard: {
    width: '48%',
    padding: Spacing.md,
    marginBottom: Spacing.md,
    alignItems: 'center',
  },
  benefitIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  benefitTitle: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  benefitDescription: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 16,
  },
  testimonialCard: {
    padding: Spacing.lg,
  },
  testimonialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  testimonialAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  testimonialInfo: {
    flex: 1,
  },
  testimonialName: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    marginBottom: 2,
  },
  testimonialTitle: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  testimonialText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    lineHeight: 22,
    fontStyle: 'italic',
  },
});

export default DomainRegistrationScreen;
