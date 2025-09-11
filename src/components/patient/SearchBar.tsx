import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Alert, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Shadows } from '../../constants/theme';

interface SearchBarProps {
  style?: StyleProp<ViewStyle>;
}

const SearchBar: React.FC<SearchBarProps> = ({ style }) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.text.tertiary} style={styles.searchIcon} />
        <TextInput
          placeholder="Search doctors, specialists..."
          style={styles.input}
          placeholderTextColor={Colors.text.tertiary}
        />
      </View>
      <TouchableOpacity 
        style={styles.filterButton}
        onPress={() => Alert.alert('Filters', 'Advanced filter options would be displayed here.')}
      >
        <Ionicons name="options-outline" size={24} color={Colors.accent} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.primaryLight,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    ...Shadows.sm,
  },
  searchIcon: {
    paddingLeft: Spacing.md,
  },
  input: {
    flex: 1,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.sm,
    ...Typography.styles.body1,
    color: Colors.primaryDark,
  },
  filterButton: {
    marginLeft: Spacing.md,
    padding: Spacing.sm,
  },
});

export default SearchBar;