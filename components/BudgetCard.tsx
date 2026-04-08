import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';
import { Typography } from '../constants/Typography';

interface BudgetCardProps {
  title: string;
  total: number;
  spent: number;
  remainingText?: string;
  isCoop?: boolean;
}

export const BudgetCard: React.FC<BudgetCardProps> = ({ title, total, spent, remainingText = "Remaining Budget", isCoop }) => {
  const remaining = total - spent;
  const percentage = Math.min((spent / total) * 100, 100);
  
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.amount}>${spent.toFixed(2)}</Text>
      
      {isCoop && (
        <Text style={styles.coopText}>Your Contribution: ${(total / 2).toFixed(2)}</Text>
      )}

      <View style={styles.divider} />
      
      <View style={styles.row}>
        <Text style={styles.remainingLabel}>{remainingText}</Text>
        <Text style={styles.remainingValue}>${remaining.toFixed(2)}</Text>
      </View>
      
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${percentage}%` }]} />
      </View>
      <Text style={styles.percentageText}>{Math.round(100 - percentage)}% left</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 20,
  },
  title: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  amount: {
    ...Typography.heading1,
    color: Colors.text,
    marginBottom: 4,
  },
  coopText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  remainingLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  remainingValue: {
    ...Typography.heading3,
    color: Colors.primaryDark,
  },
  progressContainer: {
    height: 8,
    backgroundColor: Colors.primaryLight,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  percentageText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'right',
  }
});
