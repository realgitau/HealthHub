import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProviderTabsParamList } from '../../types';
import { Colors, Typography, Spacing, Layout, Shadows } from '../../constants/theme';
import SearchBar from '../../components/provider/SearchBar';
import PatientListItem, { Patient } from '../../components/provider/PatientListItem';

// Mock Data
const mockPatients: Patient[] = [
  { id: '1', name: 'Sarah Wanjiku', lastVisit: '2025-09-15', hasAlerts: true },
  { id: '2', name: 'John Mwangi', lastVisit: '2025-09-10', hasAlerts: false },
  { id: '3', name: 'Grace Kimani', lastVisit: '2025-09-08', hasAlerts: false },
  { id: '4', name: 'David Kariuki', lastVisit: '2025-08-22', hasAlerts: false },
  { id: '5', name: 'Mary Njeri', lastVisit: '2025-08-15', hasAlerts: true },
  { id: '6', name: 'Peter Omondi', lastVisit: '2025-08-01', hasAlerts: false },
  { id: '7', name: 'Fatuma Ali', lastVisit: '2025-07-28', hasAlerts: false },
  { id: '8', name: 'James Kamau', lastVisit: '2025-07-19', hasAlerts: false },
];

type PatientsScreenNavigationProp = StackNavigationProp<
  ProviderTabsParamList,
  'Patients'
>;

interface Props {
  navigation: PatientsScreenNavigationProp;
}

const PatientsScreen: React.FC<Props> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const insets = useSafeAreaInsets();

  const filteredPatients = useMemo(() => {
    if (!searchQuery) {
      return mockPatients;
    }
    return mockPatients.filter(patient =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
        <Ionicons name="people-outline" size={64} color={Colors.gray[300]} />
        <Text style={styles.emptyTitle}>No Patients Found</Text>
        <Text style={styles.emptySubtitle}>
          {searchQuery ? 'Try adjusting your search.' : 'Add a new patient to get started.'}
        </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        placeholder="Search for a patient..."
        style={{ paddingTop: insets.top }}
      />
      
      <FlatList
        data={filteredPatients}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PatientListItem
            patient={item}
            onPress={() => navigation.navigate('PatientDetail', { patientId: item.id })}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
      />

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => Alert.alert('Add Patient', 'Navigate to the New Patient form.')}
      >
        <Ionicons name="add" size={32} color={Colors.text.inverse} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    padding: Spacing.md,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
    paddingBottom: 100, // Offset for FAB
  },
  emptyTitle: {
    ...Typography.styles.h3,
    color: Colors.primaryDark,
    marginTop: Spacing.md,
  },
  emptySubtitle: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  fab: {
    position: 'absolute',
    right: Spacing.lg,
    bottom: Spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.lg,
  }
});

export default PatientsScreen;