import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Typography, BorderRadius } from '../../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

interface ChartPlaceholderProps {
  data: number[]; // Array of values between 0 and 100
  color: string;
}

const ChartPlaceholder: React.FC<ChartPlaceholderProps> = ({ data, color }) => {
  return (
    <View style={styles.container}>
      {data.map((value, index) => {
        const height = Math.max(10, value); // Ensure a minimum height
        return (
          <View key={index} style={styles.barWrapper}>
            <View style={[styles.bar, { height: `${height}%`, backgroundColor: color }]} />
          </View>
        );
      })}
      <LinearGradient
        colors={[`${color}00`, `${color}33`]}
        style={styles.gradient}
      />
      <View style={styles.overlay}>
        <Text style={styles.overlayText}>Chart data is for demonstration purposes</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 150,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: Colors.gray[50],
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    overflow: 'hidden',
  },
  barWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    marginHorizontal: 2,
  },
  bar: {
    width: '100%',
    borderRadius: 4,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  overlayText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    fontWeight: '500',
    textAlign: 'center',
  }
});

export default ChartPlaceholder;