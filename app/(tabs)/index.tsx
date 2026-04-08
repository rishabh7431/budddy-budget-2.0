import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { Typography } from '../../constants/Typography';
import { BudgetCard } from '../../components/BudgetCard';
import { CategoryBar } from '../../components/CategoryBar';
import { FloatingActionButton } from '../../components/FloatingActionButton';
import { mockPersonalBudget, mockCategoryBudgets, mockCategories } from '../../data/mockData';

export default function HomeScreen() {
  const handleAddExpense = () => {
    router.push('/expense-modal');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, user</Text>
          <Text style={styles.subtitle}>Here's your monthly overview</Text>
        </View>

        <BudgetCard 
          title="Total Spending" 
          total={mockPersonalBudget.total} 
          spent={mockPersonalBudget.spent} 
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category Breakdown</Text>
          {mockCategoryBudgets.map((cb) => {
            const category = mockCategories.find(c => c.id === cb.categoryId);
            if (!category) return null;
            return (
              <CategoryBar 
                key={cb.categoryId} 
                category={category} 
                spent={cb.spent} 
                limit={cb.limit} 
              />
            );
          })}
        </View>
      </ScrollView>
      <FloatingActionButton onPress={handleAddExpense} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100, // Space for FAB
  },
  header: {
    marginBottom: 20,
  },
  greeting: {
    ...Typography.heading1,
    color: Colors.text,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  section: {
    marginTop: 10,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    ...Typography.heading3,
    color: Colors.text,
    marginBottom: 16,
  }
});
