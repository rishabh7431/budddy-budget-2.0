import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { Typography } from '../../constants/Typography';
import { BudgetCard } from '../../components/BudgetCard';
import { FloatingActionButton } from '../../components/FloatingActionButton';
import { useBudgetData } from '../hooks/useBudgetData';

export default function HomeScreen() {
  const { personalSpent, loading, profile, transactions } = useBudgetData();
  const insets = useSafeAreaInsets();

  const handleAddExpense = () => {
    router.push('/expense-modal');
  };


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
