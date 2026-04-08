import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { Typography } from '../../constants/Typography';
import { BudgetCard } from '../../components/BudgetCard';
import { CategoryBar } from '../../components/CategoryBar';
import { FloatingActionButton } from '../../components/FloatingActionButton';
import { useBudgetData } from '../hooks/useBudgetData';
import { mockPersonalBudget, mockCategoryBudgets, mockCategories } from '../../data/mockData';

export default function HomeScreen() {
  const { personalSpent, loading, profile, transactions } = useBudgetData();
  const insets = useSafeAreaInsets();

  const handleAddExpense = () => {
    router.push('/expense-modal');
  };

  // Derive dynamic category limits based on live transactions
  const dynamicCategoryBudgets = mockCategoryBudgets.map(cb => {
    const spentInCategory = transactions
      .filter((t: any) => t.categoryId === cb.categoryId && t.type === 'Personal')
      .reduce((sum: number, t: any) => sum + (Number(t.amount) || 0), 0);
    return { ...cb, spent: spentInCategory };
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, {profile?.username || 'user'}</Text>
          <Text style={styles.subtitle}>Here's your monthly overview</Text>
        </View>

        <BudgetCard 
          title="Total Spending" 
          total={profile?.personalBudget || 2500} 
          spent={personalSpent} 
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category Breakdown</Text>
          {dynamicCategoryBudgets.map((cb) => {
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
