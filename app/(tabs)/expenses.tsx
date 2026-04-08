import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { Typography } from '../../constants/Typography';
import { TransactionItem } from '../../components/TransactionItem';
import { SegmentedControl } from '../../components/SegmentedControl';
import { FloatingActionButton } from '../../components/FloatingActionButton';
import { mockTransactions, mockCategories } from '../../data/mockData';

export default function ExpensesScreen() {
  const [filterIndex, setFilterIndex] = useState(0);
  const options = ['All', 'Personal', 'Co-op'];

  const filteredTransactions = mockTransactions.filter(t => {
    if (filterIndex === 0) return true;
    if (filterIndex === 1) return t.type === 'Personal';
    return t.type === 'Co-op';
  });

  const totalHistory = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);

  const handleAddExpense = () => {
    router.push('/expense-modal');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.totalLabel}>Total History</Text>
        <Text style={styles.totalValue}>${totalHistory.toFixed(2)}</Text>
        <SegmentedControl 
          options={options} 
          selectedIndex={filterIndex} 
          onChange={setFilterIndex} 
        />
      </View>
      
      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const category = mockCategories.find(c => c.id === item.categoryId) || mockCategories[0];
          return (
            <TransactionItem 
              transaction={item} 
              category={category} 
              onDelete={() => console.log('Delete', item.id)}
            />
          );
        }}
        ListEmptyComponent={<Text style={styles.emptyText}>No expenses found.</Text>}
      />
      
      <FloatingActionButton onPress={handleAddExpense} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  totalLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  totalValue: {
    ...Typography.heading1,
    color: Colors.text,
  },
  listContent: {
    padding: 20,
    paddingBottom: 100, // For FAB
  },
  emptyText: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 40,
  }
});
