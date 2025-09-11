import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ImageBackground,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PatientTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import SearchBar from '../../components/patient/SearchBar';
import ProviderListItem, { Provider } from '../../components/patient/ProviderListItem';

// Mock Data
const mockProviders: Provider[] = [
  { id: '1', name: 'Dr. Jane Wanjiku', specialty: 'General Practitioner', address: 'Afya Center, Nairobi', distance: 1.2, rating: 4.9, reviewCount: 152, isAvailable: true },
  { id: '2', name: 'Nairobi Dental Clinic', specialty: 'Dentist', address: 'Hurlingham, Nairobi', distance: 3.5, rating: 4.8, reviewCount: 98, isAvailable: true },
  { id: '3', name: 'Dr. John Mbugua', specialty: 'Cardiologist', address: 'Nairobi Hospital', distance: 2.1, rating: 4.9, reviewCount: 210, isAvailable: false },
  { id: '4', name: 'Westlands Vision Care', specialty: 'Optometrist', address: 'Westlands, Nairobi', distance: 5.8, rating: 4.7, reviewCount: 76, isAvailable: true },
  { id: '5', name: 'Dr. Sarah Mwangi', specialty: 'Pediatrician', address: 'Gertrude\'s Children\'s Hospital', distance: 4.2, rating: 5.0, reviewCount: 180, isAvailable: false },
];

const providerLocationsOnMap = [
    { top: '35%', left: '50%', id: '1' },
    { top: '25%', left: '20%', id: '2' },
    { top: '60%', left: '30%', id: '3' },
    { top: '70%', left: '75%', id: '4' },
    { top: '45%', left: '80%', id: '5' },
];

type SearchScreenNavigationProp = StackNavigationProp<
  PatientTabsParamList,
  'Search'
>;

interface Props {
  navigation: SearchScreenNavigationProp;
}

const SearchScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <SearchBar style={{ paddingTop: insets.top + Spacing.sm, paddingBottom: Spacing.md }} />
      
      {/* Dummy Map View */}
      <View style={styles.mapContainer}>
        <ImageBackground 
            source={require('../../../assets/images/map_bg.png')}
            style={styles.mapView}
            resizeMode='cover'
        >
            {providerLocationsOnMap.map(loc => (
                <View key={loc.id} style={[styles.mapMarker, {top: loc.top, left: loc.left}]}>
                    <Ionicons name="location" size={32} color={Colors.accent} />
                </View>
            ))}
             <View style={styles.userLocationMarker}>
                <View style={styles.userDot} />
            </View>
        </ImageBackground>
      </View>
      
      {/* Results List */}
      <View style={styles.listContainer}>
        <Text style={styles.resultsHeader}>
            {mockProviders.length} providers found near you
        </Text>
        <FlatList
          data={mockProviders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProviderListItem
              provider={item}
              onPress={() => navigation.navigate('ProviderDetail', { providerId: item.id })}
              onBookPress={() => navigation.navigate('BookAppointment', { providerId: item.id })} // <-- This is the corrected line
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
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
  }
});

export default SearchScreen;