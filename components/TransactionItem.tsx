import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Typography } from '../constants/Typography';
import { Transaction, Category } from '../types';

interface TransactionItemProps {
  transaction: Transaction;
  category: Category;
  onDelete?: () => void;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction, category, onDelete }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: category.color + '20' }]}>
        <Ionicons name={category.icon as any} size={24} color={category.color} />
      </View>
      
      <View style={styles.detailsContainer}>
        <Text style={styles.description}>{transaction.description}</Text>
        <Text style={styles.date}>{transaction.date} • {transaction.type}</Text>
      </View>
      
      <View style={styles.amountContainer}>
        <Text style={styles.amount}>-${transaction.amount.toFixed(2)}</Text>
        {onDelete && (
          <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
            <Ionicons name="trash-outline" size={18} color={Colors.danger} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  description: {
    ...Typography.bodyLarge,
    color: Colors.text,
    marginBottom: 4,
  },
  date: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  amountContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  amount: {
    ...Typography.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  deleteButton: {
    padding: 4,
  }
});
