import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';
import { Typography } from '../constants/Typography';
import { Category } from '../types';

interface CategoryBarProps {
  category: Category;
  spent: number;
  limit?: number;
}

export const CategoryBar: React.FC<CategoryBarProps> = ({ category, spent, limit }) => {
  // If limit is provided, use it for percentage, otherwise assume progress bar is visual relative
  // For the dashboard, we might not have limits, just showing amount. Let's make limit optional.
  const displayLimit = limit || Math.max(spent * 1.5, 100); // Dummy scale if no limit
  const percentage = Math.min((spent / displayLimit) * 100, 100);
  
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.amount}>${spent.toFixed(2)}</Text>
      </View>
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${percentage}%`, backgroundColor: category.color }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  name: {
    ...Typography.body,
    color: Colors.text,
  },
  amount: {
    ...Typography.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
  },
  progressContainer: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  }
});
