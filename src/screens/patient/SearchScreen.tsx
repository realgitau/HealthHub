import React, { useState, useEffect, useRef } from 'react';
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

// Helper function to generate realistic coordinates around Nairobi
const generateNairobiCoordinates = (index: number) => {
  const baseLatitude = NAIROBI_COORDINATES.latitude;
  const baseLongitude = NAIROBI_COORDINATES.longitude;
  
  // Generate coordinates in a ~20km radius around Nairobi
  const radius = 0.18; // Approximately 20km in degrees
  const angle = (index * 2.5) % 360; // Spread providers around the city
  const distance = 0.02 + (Math.random() * radius); // Random distance from center
  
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
    distance: Math.random() * 10 + 0.5, // Mock distance for now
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
    verified: true, 
    accepting_patients: true 
  });
  const [userLocation, setUserLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  
  // Fetch providers from Supabase
  const { data: supabaseProviders, loading, error } = useProviders(searchFilters);
  
  // Transform data for the UI
  const providers = supabaseProviders?.map((provider, index) => transformProvider(provider, index)) || [];
  
  // Request location permission and get user location
  useEffect(() => {
    requestLocationPermission();
  }, []);
  
  const requestLocationPermission = async () => {
    try {
      // Request foreground permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        console.log('Permission to access location was denied');
        // Fallback to Nairobi coordinates
        setUserLocation(NAIROBI_COORDINATES);
        return;
      }
      
      getCurrentLocation();
    } catch (err) {
      console.warn(err);
      // Fallback to Nairobi coordinates
      setUserLocation(NAIROBI_COORDINATES);
    }
  };
  
  const getCurrentLocation = async () => {
    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
        timeInterval: 15000,
        distanceInterval: 10,
      });
      
      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    } catch (error) {
      console.log('Location error:', error);
      // Fallback to Nairobi coordinates
      setUserLocation(NAIROBI_COORDINATES);
    }
  };
  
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
      
      {/* Mapbox Map View */}
      <View style={styles.mapContainer}>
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
              userLocation?.longitude || NAIROBI_COORDINATES.longitude,
              userLocation?.latitude || NAIROBI_COORDINATES.latitude
            ]}
            animationMode="flyTo"
            animationDuration={2000}
          />
          
          {/* User Location Marker */}
          {userLocation && (
            <MapboxGL.PointAnnotation
              id="user-location"
              coordinate={[userLocation.longitude, userLocation.latitude]}
            >
              <View style={styles.userLocationMarker}>
                <View style={styles.userDot} />
              </View>
            </MapboxGL.PointAnnotation>
          )}
          
          {/* Provider Markers */}
          {providers.map((provider, index) => renderProviderMarker(provider, index))}
        </MapboxGL.MapView>
        
        {/* Map Controls */}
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
      
      {/* Results List */}
      <View style={styles.listContainer}>
        {loading ? (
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
              {providers.length} providers found near you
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
            
            {/* Selected Provider Details */}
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
  },
  mapView: {
    flex: 1,
    backgroundColor: Colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapMarker: {
    position: 'absolute',
  },
  userLocationMarker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.info + '40',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -12}, {translateY: -12}]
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
  // Mapbox-related styles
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
    ...Typography.styles.subtitle1,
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
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 6,
  },
  bookButtonText: {
    ...Typography.styles.button,
    color: Colors.surface,
  },
  closeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
  },
});

export default SearchScreen;