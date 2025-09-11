import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Shadows, BorderRadius } from '../../constants/theme';

interface StatCardProps {
  title: string;
  value: string;
  change: number; // Positive or negative percentage/number
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, color }) => {
  const isPositive = change >= 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
          <Ionicons name={icon} size={20} color={color} />
        </View>
        <View style={[styles.changeContainer, { backgroundColor: isPositive ? Colors.success + '20' : Colors.error + '20' }]}>
          <Ionicons name={isPositive ? 'arrow-up' : 'arrow-down'} size={12} color={isPositive ? Colors.success : Colors.error} />
          <Text style={[styles.changeText, { color: isPositive ? Colors.success : Colors.error }]}>
            {Math.abs(change)}%
          </Text>
        </View>
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.sm,
    flex: 1,
    minWidth: 160,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  changeText: {
    ...Typography.styles.caption,
    fontWeight: 'bold',
    marginLeft: Spacing.xs,
  },
  value: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
    marginVertical: Spacing.xs,
  },
  title: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
});

export default StatCard;