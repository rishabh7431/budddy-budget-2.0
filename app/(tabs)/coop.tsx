import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Typography } from '../../constants/Typography';
import { BudgetCard } from '../../components/BudgetCard';
import { CategoryBar } from '../../components/CategoryBar';
import { mockCoopBudget, mockSharedAccounts, mockCategories } from '../../data/mockData';

export default function CoopScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <BudgetCard 
          title="Shared Budget" 
          total={mockCoopBudget.total} 
          spent={mockCoopBudget.spent} 
          remainingText="Remaining Shared Funds"
          isCoop={true}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shared Accounts</Text>
          {mockSharedAccounts.map((account) => {
            const dummyCategory = {
               id: account.id,
               name: account.name,
               icon: account.name === 'Household' ? 'home-outline' : 'airplane-outline',
               color: account.name === 'Household' ? Colors.primary : Colors.warning
            };
            return (
              <CategoryBar 
                key={account.id} 
                category={dummyCategory} 
                spent={account.spent} 
                // We're making up a limit for the accounts to show a progress
                limit={account.name === 'Household' ? 1000 : 500} 
              />
            );
          })}
        </View>
      </ScrollView>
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
