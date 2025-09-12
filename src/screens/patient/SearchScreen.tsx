import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MapboxGL from '@rnmapbox/maps';
import * as Location from 'expo-location';

import { PatientTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import SearchBar from '../../components/patient/SearchBar';
import ProviderListItem, { Provider } from '../../components/patient/ProviderListItem';
import { useProviders } from '../../hooks/useSupabaseData';
import type { ProviderWithProfile } from '../../types/supabase';
import { NAIROBI_COORDINATES, MAP_STYLES, DEFAULT_MAP_SETTINGS } from '../../config/mapbox';
import { supabase } from '../../lib/supabase'; // Import the supabase client

// Helper function to generate realistic coordinates around Nairobi
const generateNairobiCoordinates = (index: number) => {
  const baseLatitude = NAIROBI_COORDINATES.latitude;
  const baseLongitude = NAIROBI_COORDINATES.longitude;
  
  const radius = 0.18; // Approximately 20km in degrees
  const angle = (index * 2.5) % 360; 
  const distance = 0.02 + (Math.random() * radius);
  
  const latitude = baseLatitude + (distance * Math.cos(angle * Math.PI / 180));
  const longitude = baseLongitude + (distance * Math.sin(angle * Math.PI / 180));
  
  return { latitude, longitude };
};

// Transform Supabase provider data to match component interface
const transformProvider = (provider: ProviderWithProfile, index: number = 0): Provider => {
  const averageRating = provider.reviews && provider.reviews.length > 0 
    ? provider.reviews.reduce((sum, review) => sum + review.rating, 0) / provider.reviews.length
    : 0;
  
  const coordinates = generateNairobiCoordinates(index);
  
  return {
    id: provider.id,
    name: provider.profiles?.full_name || 'Healthcare Provider',
    specialty: provider.specialization,
    address: `${provider.clinic_name || 'Clinic'}, ${provider.profiles?.city || 'Nairobi'}`,
    distance: Math.random() * 10 + 0.5,
    rating: Math.round(averageRating * 10) / 10,
    reviewCount: provider.reviews?.length || 0,
    isAvailable: provider.accepting_patients || false,
    coordinates,
  };
};

type SearchScreenNavigationProp = StackNavigationProp<
  PatientTabsParamList,
  'Search'
>;

interface Props {
  navigation: SearchScreenNavigationProp;
}

const SearchScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapboxGL.MapView>(null);
  const cameraRef = useRef<MapboxGL.Camera>(null);
  
  const [searchFilters, setSearchFilters] = useState({ 
    accepting_patients: true 
  });
  const [userLocation, setUserLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);

  // --- ✅ STEP 1: Destructure the `refetch` function ---
  const { data: supabaseProviders, loading, error, refetch } = useProviders(searchFilters);
  
  const providers = useMemo(() => 
    supabaseProviders?.map((provider, index) => transformProvider(provider, index)) || [],
    [supabaseProviders]
  );
  
  // --- ✅ STEP 2: Add useEffect for Real-time Subscription ---
  useEffect(() => {
    // Define the channel we want to listen to
    const channel = supabase
      .channel('public:provider_profiles')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'provider_profiles' },
        (payload) => {
          console.log('New provider detected! Refreshing list...', payload.new);
          // When a new provider is added, refetch the entire list
          refetch();
        }
      )
      .subscribe();

    // The cleanup function is crucial to prevent memory leaks
    return () => {
      supabase.removeChannel(channel);
    };
  }, [refetch]); // Rerun effect if refetch function changes (it shouldn't, but it's good practice)

  useEffect(() => {
    const initializeMap = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          console.log('Permission to access location was denied');
          setUserLocation(NAIROBI_COORDINATES);
          return;
        }

        const location = await Location.getCurrentPositionAsync({});
        setUserLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      } catch (err) {
        console.warn('Could not get location, using fallback:', err);
        setUserLocation(NAIROBI_COORDINATES);
      } finally {
        setIsMapReady(true);
      }
    };

    initializeMap();
  }, []);
  
  const handleProviderPress = (provider: Provider) => {
    setSelectedProvider(provider);
    if (provider.coordinates && cameraRef.current) {
      cameraRef.current.setCamera({
        centerCoordinate: [provider.coordinates.longitude, provider.coordinates.latitude],
        zoomLevel: 14,
        animationDuration: 1000,
      });
    }
  };
  
  const handleMapProviderPress = (provider: Provider) => {
    setSelectedProvider(provider);
  };
  
  const renderProviderMarker = (provider: Provider, index: number) => {
    if (!provider.coordinates) return null;
    
    return (
      <MapboxGL.PointAnnotation
        key={provider.id}
        id={`provider-${provider.id}`}
        coordinate={[provider.coordinates.longitude, provider.coordinates.latitude]}
        onSelected={() => handleMapProviderPress(provider)}
      >
        <View style={[
          styles.markerContainer,
          selectedProvider?.id === provider.id && styles.selectedMarker
        ]}>
          <Ionicons 
            name="medical" 
            size={20} 
            color={selectedProvider?.id === provider.id ? Colors.surface : Colors.accent} 
          />
        </View>
      </MapboxGL.PointAnnotation>
    );
  };

  return (
    <View style={styles.container}>
      <SearchBar style={{ paddingTop: insets.top + Spacing.sm, paddingBottom: Spacing.md }} />
      
      <View style={styles.mapContainer}>
        {isMapReady && userLocation ? (
          <MapboxGL.MapView
            ref={mapRef}
            style={styles.mapView}
            styleURL={MAP_STYLES.streets}
            rotateEnabled={true}
            pitchEnabled={true}
          >
            <MapboxGL.Camera
              ref={cameraRef}
              zoomLevel={DEFAULT_MAP_SETTINGS.zoomLevel}
              centerCoordinate={[
                userLocation.longitude,
                userLocation.latitude
              ]}
              animationMode="flyTo"
              animationDuration={2000}
            />
            
            <MapboxGL.PointAnnotation
              id="user-location"
              coordinate={[userLocation.longitude, userLocation.latitude]}
            >
              <View style={styles.userLocationMarker}>
                <View style={styles.userDot} />
              </View>
            </MapboxGL.PointAnnotation>
            
            {providers.map((provider, index) => renderProviderMarker(provider, index))}
          </MapboxGL.MapView>
        ) : (
          <View style={styles.mapLoadingContainer}>
            <ActivityIndicator size="large" color={Colors.accent} />
            <Text style={styles.loadingText}>Finding your location...</Text>
          </View>
        )}
        
        <TouchableOpacity 
          style={styles.myLocationButton}
          onPress={() => {
            if (userLocation && cameraRef.current) {
              cameraRef.current.setCamera({
                centerCoordinate: [userLocation.longitude, userLocation.latitude],
                zoomLevel: DEFAULT_MAP_SETTINGS.zoomLevel,
                animationDuration: 1000,
              });
            }
          }}
        >
          <Ionicons name="locate" size={24} color={Colors.accent} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.listContainer}>
        {loading && providers.length === 0 ? ( // Only show initial loading spinner
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.accent} />
            <Text style={styles.loadingText}>Finding healthcare providers...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={48} color={Colors.error} />
            <Text style={styles.errorText}>Failed to load providers</Text>
            <Text style={styles.errorSubtext}>{error}</Text>
          </View>
        ) : (
          <>
            <Text style={styles.resultsHeader}>
              {providers.length} provider{providers.length !== 1 ? 's' : ''} found near you
            </Text>
            <FlatList
              data={providers}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <ProviderListItem
                  provider={item}
                  onPress={() => handleProviderPress(item)}
                  onBookPress={() => navigation.navigate('BookAppointment', { providerId: item.id })}
                />
              )}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Ionicons name="search" size={48} color={Colors.text.tertiary} />
                  <Text style={styles.emptyText}>No providers found</Text>
                  <Text style={styles.emptySubtext}>Try adjusting your search criteria</Text>
                </View>
              }
            />
            
            {selectedProvider && (
              <View style={styles.selectedProviderCard}>
                <TouchableOpacity
                  style={styles.providerCardContent}
                  onPress={() => navigation.navigate('ProviderDetail', { providerId: selectedProvider.id })}
                >
                  <View style={styles.providerCardInfo}>
                    <Text style={styles.providerCardName}>{selectedProvider.name}</Text>
                    <Text style={styles.providerCardSpecialty}>{selectedProvider.specialty}</Text>
                    <View style={styles.providerCardRating}>
                      <Ionicons name="star" size={14} color={Colors.warning} />
                      <Text style={styles.ratingText}>{selectedProvider.rating.toFixed(1)}</Text>
                    </View>
                  </View>
                  <View style={styles.providerCardActions}>
                    <TouchableOpacity
                      style={styles.bookButton}
                      onPress={() => navigation.navigate('BookAppointment', { providerId: selectedProvider.id })}
                    >
                      <Text style={styles.bookButtonText}>Book</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setSelectedProvider(null)}
                >
                  <Ionicons name="close" size={20} color={Colors.text.secondary} />
                </TouchableOpacity>
              </View>
            )}
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  mapContainer: {
    height: '35%',
    backgroundColor: Colors.gray[200],
  },
  mapLoadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapView: {
    flex: 1,
  },
  userLocationMarker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.info + '40',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.info,
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  listContainer: {
    flex: 1,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    backgroundColor: Colors.background,
    paddingTop: Spacing.md,
  },
  resultsHeader: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
    paddingHorizontal: Layout.screen.paddingHorizontal,
    marginBottom: Spacing.sm,
  },
  listContent: {
    paddingHorizontal: Layout.screen.paddingHorizontal,
    paddingBottom: Spacing.lg,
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
  emptyContainer: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingHorizontal: Spacing.lg,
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
  markerContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.surface,
    shadowColor: Colors.text.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  selectedMarker: {
    backgroundColor: Colors.primaryDark,
    transform: [{ scale: 1.2 }],
  },
  myLocationButton: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.text.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedProviderCard: {
    position: 'absolute',
    bottom: Spacing.lg,
    left: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    shadowColor: Colors.text.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  providerCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  providerCardInfo: {
    flex: 1,
  },
  providerCardName: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    fontWeight: '600',
  },
  providerCardSpecialty: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  providerCardRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  ratingText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginLeft: 4,
  },
  providerCardActions: {
    marginLeft: Spacing.sm,
  },
  bookButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
  },
  bookButtonText: {
    ...Typography.styles.button,
    color: Colors.surface,
    fontSize: 14,
  },
  closeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
  },
});

export default SearchScreen;